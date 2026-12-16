# Installs the terminal version of DiplomaChecker (Windows) from the newest release: finds the files, downloads every
# part of a big archive, joins them, checks the SHA-256 sum and unpacks it.
#
#   & ([scriptblock]::Create((irm https://pdf-diploma-checker.github.io/diploma-checker-download/install-cli.ps1))) -Variant cli-gpu
#
# Variants: cli (no AI), cli-cpu (AI on the processor), cli-gpu (AI on an NVIDIA card). Without -Variant, cli-gpu is
# chosen when nvidia-smi is there, otherwise cli.
# Installs into %LOCALAPPDATA%\Programs\DiplomaChecker-cli (-Dir changes the folder). Run it again to update.
param(
    [ValidateSet("cli", "cli-cpu", "cli-gpu")][string]$Variant,
    [string]$Dir = (Join-Path $env:LOCALAPPDATA "Programs")
)

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"      # the progress bar of Invoke-WebRequest makes big downloads very slow
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$api = if ($env:DIPLOMACHECKER_RELEASE_API) { $env:DIPLOMACHECKER_RELEASE_API } else { "https://api.github.com/repos/PDF-Diploma-Checker/diploma-checker-download/releases/latest" }
$app = "DiplomaChecker-cli"

if (-not $Variant) {
    if (Get-Command nvidia-smi -ErrorAction SilentlyContinue) { $Variant = "cli-gpu" } else { $Variant = "cli" }
    Write-Host "Variant: $Variant (choose another one with -Variant cli|cli-cpu|cli-gpu)"
}

$release = Invoke-RestMethod -Uri $api -Headers @{ "User-Agent" = "DiplomaChecker-install" }
$archive = "DiplomaChecker-windows-$Variant.zip"
$whole = @($release.assets | Where-Object { $_.name -eq $archive })
$parts = @($release.assets | Where-Object { $_.name -match ("^" + [regex]::Escape($archive) + "\.\d{3}$") } | Sort-Object name)
$sum = @($release.assets | Where-Object { $_.name -eq "$archive.sha256" })

if ($whole.Count -eq 1) {
    $sources = $whole
} elseif ($parts.Count -gt 0 -and $sum.Count -eq 1) {
    $sources = $parts          # the checksum is uploaded after the last part: with it every part is there
} else {
    throw "The files of $Variant are not in $($release.tag_name) yet (a new release is built for a few hours). Try again later."
}

Write-Host "Installing $app ($Variant) from $($release.tag_name): $($sources.Count) file(s). This can take a while."

New-Item -ItemType Directory -Force -Path $Dir | Out-Null
$work = Join-Path $env:TEMP ("dc-cli-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $work | Out-Null
$stage = Join-Path $Dir (".$app.installing")

try {
    # one part after the other: the disk holds the archive and one part (because of zip on windows: an archive in one file is there twice for a
    # moment). ".part" keeps the download apart from $zip, which is open: an archive in one file has the same name
    $zip = Join-Path $work $archive
    $out = [IO.File]::Create($zip)
    try {
        foreach ($source in $sources) {
            $piece = Join-Path $work ($source.name + ".part")
            Write-Host "  $($source.name)"
            Invoke-WebRequest -Uri $source.browser_download_url -OutFile $piece -UseBasicParsing
            $in = [IO.File]::OpenRead($piece)
            try { $in.CopyTo($out) } finally { $in.Dispose() }
            Remove-Item -Force $piece
        }
    } finally { $out.Dispose() }

    if ($sum.Count -eq 1) {
        $expected = ((Invoke-RestMethod -Uri $sum[0].browser_download_url -Headers @{ "User-Agent" = "DiplomaChecker-install" }) -split "\s+")[0].Trim().ToLower()
        $actual = (Get-FileHash -Algorithm SHA256 -Path $zip).Hash.ToLower()
        if ($actual -ne $expected) { throw "The checksum does not match: the download is damaged. Run the command again." }
        Write-Host "Checksum correct."
    }

    if (Test-Path $stage) { Remove-Item -Recurse -Force $stage }
    New-Item -ItemType Directory -Path $stage | Out-Null
    # tar (Windows 10 and newer) unpacks big zip files; Expand-Archive of Windows PowerShell 5.1 fails above 2 GB
    if (Get-Command tar -ErrorAction SilentlyContinue) {
        & tar -xf $zip -C $stage
        if ($LASTEXITCODE -ne 0) { throw "Unpacking failed." }
    } else {
        Expand-Archive -Path $zip -DestinationPath $stage -Force
    }

    $exe = Join-Path $stage "$app\$app.exe"
    if (-not (Test-Path $exe)) { throw "The archive does not hold $app\$app.exe" }
    $target = Join-Path $Dir $app
    if (Test-Path $target) { Remove-Item -Recurse -Force $target }
    Move-Item -Path (Join-Path $stage $app) -Destination $target
} finally {
    Remove-Item -Recurse -Force $work -ErrorAction SilentlyContinue
    Remove-Item -Recurse -Force $stage -ErrorAction SilentlyContinue
}

Write-Host ""
Write-Host "Done. Run:  $(Join-Path $Dir "$app\$app.exe") thesis.pdf"
Write-Host "Needs Java 17 or newer for LanguageTool. Options: --help"
