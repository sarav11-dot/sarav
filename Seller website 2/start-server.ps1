Add-Type -AssemblyName System.Net.Http

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:8080/")
$listener.Start()

Write-Host "Server started at http://localhost:8080"

while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response
    
    $path = $request.Url.LocalPath
    if ($path -eq "/") { $path = "/index.html" }
    
    $filePath = Join-Path (Get-Location) ("." + $path)
    
    if (Test-Path $filePath -PathType Leaf) {
        $content = Get-Content $filePath -Raw
        $response.ContentType = if ($filePath -match "\.css$") { "text/css" } 
                                elseif ($filePath -match "\.js$") { "text/javascript" }
                                elseif ($filePath -match "\.(jpg|jpeg|jfif|png|gif)$") { "image/*" }
                                else { "text/html" }
        
        [byte[]] $buffer = [System.Text.Encoding]::UTF8.GetBytes($content)
        $response.ContentLength64 = $buffer.Length
        $response.OutputStream.Write($buffer, 0, $buffer.Length)
    } else {
        $response.StatusCode = 404
        $response.ContentType = "text/html"
        [byte[]] $buffer = [System.Text.Encoding]::UTF8.GetBytes("<h1>404 - Not Found</h1>")
        $response.ContentLength64 = $buffer.Length
        $response.OutputStream.Write($buffer, 0, $buffer.Length)
    }
    
    $response.OutputStream.Close()
}

$listener.Stop()
