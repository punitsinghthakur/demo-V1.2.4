param(
 [Parameter(Mandatory=$true)][string]$TextFile,
 [Parameter(Mandatory=$true)][string]$OutputName
)
$ErrorActionPreference = 'Stop'
if ($OutputName -notmatch '^[A-Za-z0-9_-]+\.wav$') { throw 'OutputName must be a simple WAV basename.' }
Add-Type -AssemblyName System.Speech
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
try {
 $voice = $synth.GetInstalledVoices() | Where-Object { $_.Enabled -and $_.VoiceInfo.Culture.Name -like 'hi-*' } | Select-Object -First 1
 if (-not $voice) { throw 'No installed Hindi System.Speech voice. Record narration or install a supported Hindi voice separately.' }
 $synth.SelectVoice($voice.VoiceInfo.Name)
 $root = Split-Path -Parent $PSScriptRoot
 $folder = Join-Path $root 'public\audio'
 $out = Join-Path $folder $OutputName
 if (Test-Path -LiteralPath $out) { throw 'Audio file already exists; choose another output name.' }
 New-Item -ItemType Directory -Path $folder -Force | Out-Null
 $text = [System.IO.File]::ReadAllText((Resolve-Path -LiteralPath $TextFile),[System.Text.Encoding]::UTF8)
 $synth.SetOutputToWaveFile($out)
 $synth.Speak($text)
 $synth.SetOutputToNull()
 Write-Host "Saved $out (voice: $($voice.VoiceInfo.Name))"
} finally { $synth.Dispose() }
