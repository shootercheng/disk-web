package main

import (
	"context"
	"errors"
	"fmt"
	"net"
	"net/http"
	"os"
	"os/exec"
	"os/signal"
	"runtime"
	"strings"
	"syscall"
	"time"

	"github.com/shootercheng/disk-web/internal/config"
	"github.com/shootercheng/disk-web/internal/llm"
	"github.com/shootercheng/disk-web/internal/server"
	"github.com/shootercheng/disk-web/internal/store"
	"github.com/shootercheng/disk-web/web"
)

func main() {
	cfg := config.Parse()

	scanStore, err := store.LoadScanStore(cfg.ScanPath, cfg.AdvicePath, cfg.Lang)
	if err != nil {
		fmt.Fprintf(os.Stderr, "Failed to load scan file: %v\n", err)
		os.Exit(1)
	}

	loopbackOnly := isLoopbackAddr(cfg.Addr)
	if !loopbackOnly {
		fmt.Fprintf(os.Stderr, "WARNING: Listening on non-loopback address %s exposes local file deletion over the network!\n", cfg.Addr)
	}

	var explainer *llm.Explainer
	if cfg.LLMEnabled() {
		explainer = llm.NewExplainer(llm.Config{
			BaseURL: cfg.LLMBaseURL,
			APIKey:  cfg.LLMAPIKey,
			Model:   cfg.LLMModel,
			Lang:    cfg.Lang,
			Timeout: cfg.LLMTimeout,
		})
	}

	srv, err := server.New(server.Options{
		Lang:         cfg.Lang,
		LLMEnabled:   cfg.LLMEnabled(),
		LLMModel:     cfg.LLMModel,
		LoopbackOnly: loopbackOnly,
		StaticFS:     web.FS(),
	}, scanStore, store.NewExplainCache(), explainer)
	if err != nil {
		fmt.Fprintf(os.Stderr, "Failed to initialize server: %v\n", err)
		os.Exit(1)
	}

	httpServer := &http.Server{
		Addr:              cfg.Addr,
		Handler:           srv.Handler(),
		ReadHeaderTimeout: 10 * time.Second,
	}

	ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()

	url := "http://" + displayHost(cfg.Addr)
	fmt.Printf("disk-web started at %s\n", url)
	fmt.Printf("  scan file   : %s (%d items)\n", scanStore.ScanPath(), scanStore.Stats().Total)
	if scanStore.AdviceLoaded() {
		fmt.Printf("  advice file : %s (loaded)\n", scanStore.AdvicePath())
	} else {
		fmt.Printf("  advice file : %s (not loaded, running without AI advice)\n", cfg.AdvicePath)
	}
	if cfg.LLMEnabled() {
		fmt.Printf("  LLM explain : enabled (%s @ %s)\n", cfg.LLMModel, cfg.LLMBaseURL)
	} else {
		fmt.Printf("  LLM explain : disabled (set LLM_BASE_URL / LLM_API_KEY to enable)\n")
	}

	if cfg.OpenBrowser {
		go openBrowser(url)
	}

	go func() {
		<-ctx.Done()
		shutdownCtx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
		defer cancel()
		_ = httpServer.Shutdown(shutdownCtx)
	}()

	if err := httpServer.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		fmt.Fprintf(os.Stderr, "Server error: %v\n", err)
		os.Exit(1)
	}
}

func isLoopbackAddr(addr string) bool {
	host, _, err := net.SplitHostPort(addr)
	if err != nil {
		host = addr
	}
	host = strings.Trim(strings.ToLower(host), "[]")
	if host == "localhost" {
		return true
	}
	ip := net.ParseIP(host)
	return ip != nil && ip.IsLoopback()
}

func displayHost(addr string) string {
	host, port, err := net.SplitHostPort(addr)
	if err != nil {
		return addr
	}
	if host == "" || host == "0.0.0.0" || host == "::" {
		return "127.0.0.1:" + port
	}
	return addr
}

func openBrowser(url string) {
	var cmd *exec.Cmd
	switch runtime.GOOS {
	case "darwin":
		cmd = exec.Command("open", url)
	case "windows":
		cmd = exec.Command("rundll32", "url.dll,FileProtocolHandler", url)
	default:
		cmd = exec.Command("xdg-open", url)
	}
	_ = cmd.Start()
}
