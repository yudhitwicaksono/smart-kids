param(
  [string]$CommitMessage = "chore: update smart-kids",
  [string]$MainBranch = "master",
  [switch]$CreateAndMergePR
)

$ErrorActionPreference = "Stop"

function Invoke-Checked {
  param([scriptblock]$Command, [string]$ErrorMessage)
  & $Command
  if ($LASTEXITCODE -ne 0) {
    throw "$ErrorMessage (exit code $LASTEXITCODE)"
  }
}

$currentBranch = (git branch --show-current).Trim()
if (-not $currentBranch) {
  throw "Tidak dapat mendeteksi branch git saat ini."
}

Write-Host "==> Branch aktif: $currentBranch" -ForegroundColor Cyan

# 1. Pastikan semua file .md tidak ikut ter-commit
git rm -r --cached --ignore-unmatch "*.md" | Out-Null

# 2. Stage dan commit perubahan jika ada
git add -A
$status = git status --porcelain
if ($status) {
  Invoke-Checked { git commit -m $CommitMessage } "Gagal membuat commit"
  Write-Host "==> Commit berhasil dibuat." -ForegroundColor Green
} else {
  Write-Host "==> Tidak ada perubahan baru untuk di-commit." -ForegroundColor Yellow
}

# 3. Pull + Merge dari remote jika branch remote sudah ada
$hasOrigin = (git remote) -contains "origin"
if (-not $hasOrigin) {
  throw "Remote 'origin' belum diatur."
}

Invoke-Checked { git fetch origin } "Gagal fetch dari origin"
$remoteBranchExists = git ls-remote --heads origin $currentBranch
if ($remoteBranchExists) {
  Write-Host "==> Pull & merge dari origin/$currentBranch..." -ForegroundColor Cyan
  Invoke-Checked { git pull --no-rebase origin $currentBranch } "Gagal pull/merge dari origin/$currentBranch"
}

# 4. Push ke origin
Write-Host "==> Push ke origin/$currentBranch..." -ForegroundColor Cyan
Invoke-Checked { git push -u origin $currentBranch } "Gagal push ke origin/$currentBranch"

# 5. Opsional: Buat PR dan merge otomatis ke branch utama jika berada di feature branch
if ($CreateAndMergePR -and $currentBranch -ne $MainBranch) {
  Write-Host "==> Membuat Pull Request & merge ke $MainBranch..." -ForegroundColor Cyan
  Invoke-Checked { gh pr create --base $MainBranch --head $currentBranch --title $CommitMessage --body "Auto-sync dari $currentBranch" } "Gagal membuat PR"
  Invoke-Checked { gh pr merge $currentBranch --merge --delete-branch } "Gagal merge PR"
  Invoke-Checked { git checkout $MainBranch } "Gagal checkout ke $MainBranch"
  Invoke-Checked { git pull origin $MainBranch } "Gagal pull $MainBranch"
}

Write-Host "==> Sinkronisasi GitHub selesai!" -ForegroundColor Green
