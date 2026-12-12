# ============================================
# Muhammad Anas - Week 1 Push Script
# Run this in PowerShell on YOUR PC only
# ============================================
# 1. Install Node.js LTS first: https://nodejs.org
# 2. Install Git first (if not already): https://git-scm.com
# 3. Create empty repo on GitHub first:
#    https://github.com/new -> name: student-performance-dashboard -> Public -> NO README
# 4. Then right-click this file -> Run with PowerShell
# ============================================

$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "=== Student Performance Dashboard - Week 1 Setup ===" -ForegroundColor Cyan

# Check Node and Git
Write-Host "`nChecking Node.js and Git..." -ForegroundColor Yellow
try { node --version } catch { Write-Host "Node.js NOT found. Install from https://nodejs.org then re-run." -ForegroundColor Red; pause; exit }
try { git --version } catch { Write-Host "Git NOT found. Install from https://git-scm.com then re-run." -ForegroundColor Red; pause; exit }

$projectDir = "$env:USERPROFILE\student-performance-dashboard"
Write-Host "`nProject folder will be: $projectDir" -ForegroundColor Green

if (Test-Path $projectDir) {
    Write-Host "Folder already exists, deleting..." -ForegroundColor Yellow
    Remove-Item $projectDir -Recurse -Force
}

New-Item -ItemType Directory -Path $projectDir | Out-Null
Set-Location $projectDir

Write-Host "`nCreating Next.js app (JavaScript, Tailwind, App Router)..." -ForegroundColor Yellow
# Non-interactive create-next-app for Next.js 15 style
npx -y create-next-app@latest . --js --eslint --tailwind --app --src-dir --import-alias "@/*" --use-npm --turbopack 2>&1 | Out-Host

Write-Host "`nTesting app build..." -ForegroundColor Yellow
npm run build | Out-Host

Write-Host "`nInitializing Git and pushing to GitHub..." -ForegroundColor Yellow
git init
git branch -M main
git add .
git config user.name "Muhammad Anas"
git config user.email "miananasdev@users.noreply.github.com"
git commit -m "chore: scaffold Next.js app with Tailwind CSS"
git remote remove origin 2>$null
git remote add origin https://github.com/miananasdev-droid/student-performance-dashboard.git
git push -u origin main

Write-Host "`n=== DONE! ===" -ForegroundColor Green
Write-Host "Open: https://github.com/miananasdev-droid/student-performance-dashboard"
Write-Host "Then run: npm run dev  ->  http://localhost:3000"
pause
