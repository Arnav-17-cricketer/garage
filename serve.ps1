$port = 8000
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")

try {
    $listener.Start()
} catch {
    Write-Host "Port $port is busy, trying port 8080..." -ForegroundColor Yellow
    $port = 8080
    $listener = New-Object System.Net.HttpListener
    $listener.Prefixes.Add("http://localhost:$port/")
    try {
        $listener.Start()
    } catch {
        Write-Host "Port 8080 is also busy. Please free up port 8000 or 8080." -ForegroundColor Red
        Exit
    }
}

$url = "http://localhost:$port/"
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host " Apex Garage Local Development Server" -ForegroundColor Green
Write-Host " Hosting site at: $url" -ForegroundColor White
Write-Host " Press Ctrl+C in this console to stop" -ForegroundColor Yellow
Write-Host "==========================================" -ForegroundColor Cyan

# Open the default web browser to the page
try {
    Start-Process $url
} catch {
    Write-Host "Please open $url manually in your web browser." -ForegroundColor Yellow
}

$root = (Resolve-Path .).Path
while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        $urlPath = $request.Url.LocalPath
        if ($urlPath -eq "/") {
            $urlPath = "/index.html"
        }

        # Clean path and combine with root
        $localPath = [System.IO.Path]::Combine($root, $urlPath.TrimStart('/'))
        
        # Verify file exists and is within root directory (security check)
        $fullPath = [System.IO.Path]::GetFullPath($localPath)
        if (-not $fullPath.StartsWith($root)) {
            $response.StatusCode = 403
            $response.Close()
            continue
        }

        if (Test-Path $fullPath -PathType Leaf) {
            $ext = [System.IO.Path]::GetExtension($fullPath).ToLower()
            $mimeType = switch ($ext) {
                ".html" { "text/html; charset=utf-8" }
                ".css"  { "text/css" }
                ".js"   { "application/javascript; charset=utf-8" }
                ".json" { "application/json; charset=utf-8" }
                ".png"  { "image/png" }
                ".jpg"  { "image/jpeg" }
                ".jpeg" { "image/jpeg" }
                ".gif"  { "image/gif" }
                ".svg"  { "image/svg+xml" }
                ".ico"  { "image/x-icon" }
                default { "application/octet-stream" }
            }

            $bytes = [System.IO.File]::ReadAllBytes($fullPath)
            $response.ContentType = $mimeType
            $response.ContentLength64 = $bytes.Length
            
            # Add CORS headers just in case
            $response.Headers.Add("Access-Control-Allow-Origin", "*")
            $response.Headers.Add("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            $response.Headers.Add("Access-Control-Allow-Headers", "Content-Type")

            $response.OutputStream.Write($bytes, 0, $bytes.Length)
            Write-Host "$(Get-Date -Format 'HH:mm:ss') - 200 - $mimeType - $urlPath" -ForegroundColor Gray
        } else {
            $response.StatusCode = 404
            $errBytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found: $urlPath")
            $response.ContentType = "text/plain"
            $response.OutputStream.Write($errBytes, 0, $errBytes.Length)
            Write-Host "$(Get-Date -Format 'HH:mm:ss') - 404 - Not Found - $urlPath" -ForegroundColor Red
        }
        $response.Close()
    } catch {
        # Catch any errors like abort or socket close
        if ($listener.IsListening) {
            Write-Host "Server Error: $_" -ForegroundColor Red
        }
    }
}
