# Regenera HTML y exporta PDFs (web A4 horizontal + móvil 9:16). Uso: powershell -File export.ps1
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
node build.mjs
$e = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
if (!(Test-Path $e)) { $e = "$env:ProgramFiles\Google\Chrome\Application\chrome.exe" }
$d = (Get-Location).Path
foreach ($p in @(@('index.html','Cronograma-Santiago-Detailing-web.pdf'), @('index-movil.html','Cronograma-Santiago-Detailing-movil.pdf'))) {
  $a = @('--headless=new','--disable-gpu','--no-pdf-header-footer','--virtual-time-budget=10000', "--print-to-pdf=$d\$($p[1])", "file:///$($d -replace '\\','/')/$($p[0])")
  Start-Process $e -ArgumentList $a -Wait -NoNewWindow -RedirectStandardError "$env:TEMP\edge-pdf.log"
}
Get-ChildItem *.pdf | ForEach-Object { "{0}  {1} KB" -f $_.Name, [int]($_.Length/1KB) }
