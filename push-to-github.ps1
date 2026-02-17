# Push Ally's Gym to https://github.com/hrmughal35/allysgym2.git
# Run this from the project folder in PowerShell, or run the commands below manually.

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Test-Path .git)) {
    Write-Host "Initializing git repository..."
    git init
}

$remote = "origin"
$url = "https://github.com/hrmughal35/allysgym2.git"

if ((git remote 2>$null) -notcontains $remote) {
    Write-Host "Adding remote $remote..."
    git remote add $remote $url
} else {
    Write-Host "Setting remote $remote URL..."
    git remote set-url $remote $url
}

Write-Host "Adding all files..."
git add .

Write-Host "Committing..."
git commit -m "Initial commit: Ally's Gym website - Next.js, Tailwind, Framer Motion" 2>$null
if ($LASTEXITCODE -ne 0) {
    # Maybe nothing to commit or already committed
    git status
}

Write-Host "Pushing to main..."
git branch -M main
git push -u origin main

Write-Host "Done. Repo: $url"
