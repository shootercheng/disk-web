.PHONY: build run test clean

build: clean
	@mkdir -p bin
	go build -o bin/disk-web ./cmd/disk-web

run:
	go run ./cmd/disk-web -s=scan.txt -a=advice.json -l=zh

test:
	go test -v ./...

clean:
	@rm -rf bin
