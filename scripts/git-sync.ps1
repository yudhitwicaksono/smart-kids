param(
  [string]$CommitMessage = "chore: update smart-kids",
  [string]$MainBranch = "master",
  [switch]$CreateAndMergePR
)

$ErrorActionPreference = "Stop"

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
  git commit -m $CommitMessage
  Write-Host "==> Commit berhasil dibuat." -ForegroundColor Green
} else {
  Write-Host "==> Tidak ada perubahan baru untuk di-commit." -ForegroundColor Yellow
}

# 3. Pull + Merge dari remote jika branch remote sudah ada
$hasOrigin = (git remote) -contains "origin"
if (-not $hasOrigin) {
  throw "Remote 'origin' belum diatur."
}

git fetch origin
$remoteBranchExists = git ls-remote --heads origin $currentBranch
if ($remoteBranchExists) {
  Write-Host "==> Pull & merge dari origin/$currentBranch..." -ForegroundColor Cyan
  git pull --no-rebase origin $currentBranch
}

# 4. Push ke origin
Write-Host "==> Push ke origin/$currentBranch..." -ForegroundColor Cyan
git push -u origin $currentBranch

# 5. Opsional: Buat PR dan merge otomatis ke branch utama jika berada di feature branch
if ($CreateAndMergePR -and $currentBranch -ne $MainBranch) {
  Write-Host "==> Membuat Pull Request & merge ke $MainBranch..." -ForegroundColor Cyan
  gh pr create --base $MainBranch --head $currentBranch --title $CommitMessage --body "Auto-sync dari $currentBranch"
  gh pr merge $currentBranch --merge --delete-branch
  git checkout $MainBranch
  git pull origin $MainBranch
}

Write-Host "==> Sinkronisasi GitHub selesai!" -ForegroundColor Green
