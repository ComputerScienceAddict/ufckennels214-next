# Load GITHUB_TOKEN from .env (current dir or parent Websites folder)
$envPath = $null
foreach ($p in @(Join-Path $PSScriptRoot ".env"), (Join-Path (Split-Path $PSScriptRoot -Parent) ".env")) {
    if (Test-Path $p) { $envPath = $p; break }
}
if ($envPath) {
    $lines = [System.IO.File]::ReadAllLines($envPath)
    foreach ($line in $lines) {
        $t = $line.Trim()
        if ($t -and $t -notmatch '^\s*#') {
            if ($t -match '^\s*GITHUB_TOKEN\s*=\s*(.+)$')           { $env:GITHUB_TOKEN = $matches[1].Trim().Trim('"').Trim("'"); break }
            if ($t -match '^\s*GH_TOKEN\s*=\s*(.+)$')              { $env:GITHUB_TOKEN = $matches[1].Trim().Trim('"').Trim("'"); break }
            if ($t -match '^\s*GITHUB_ACCESS_TOKEN\s*=\s*(.+)$')  { $env:GITHUB_TOKEN = $matches[1].Trim().Trim('"').Trim("'"); break }
            if ($t -match '^\s*GIT_TOKEN\s*=\s*(.+)$')            { $env:GITHUB_TOKEN = $matches[1].Trim().Trim('"').Trim("'"); break }
        }
    }
}
if (-not $env:GITHUB_TOKEN) {
    Write-Host "GITHUB_TOKEN not set. Tried .env in: $(if ($envPath) { $envPath } else { 'none found' })."
    Write-Host "Add to .env in this folder or in Websites: GITHUB_TOKEN=ghp_yourTokenHere"
    Write-Host "Or run: `$env:GITHUB_TOKEN='your_token'; .\push-to-github.ps1"
    exit 1
}

Set-Location $PSScriptRoot
$user = (Invoke-RestMethod -Uri "https://api.github.com/user" -Headers @{ Authorization = "token $($env:GITHUB_TOKEN)" }).login
$repoName = "ufckennels214-next"
try {
    Invoke-RestMethod -Method Post -Uri "https://api.github.com/user/repos" -Headers @{ Authorization = "token $($env:GITHUB_TOKEN)" } -Body (@{ name = $repoName; private = $false } | ConvertTo-Json) -ContentType "application/json" | Out-Null
} catch {
    if ($_.Exception.Response.StatusCode -ne 422) { throw }
}
git remote remove origin 2>$null
git remote add origin "https://$($env:GITHUB_TOKEN)@github.com/$user/$repoName.git"
git push -u origin main
Write-Host "Pushed to https://github.com/$user/$repoName"
