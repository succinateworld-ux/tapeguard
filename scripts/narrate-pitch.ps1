$ErrorActionPreference = 'Stop'
$pitchRoot = Split-Path -Parent $PSScriptRoot
$pitchDir = Join-Path $pitchRoot 'artifacts\pitch'
$pitchScenes = Get-Content (Join-Path $pitchDir 'scenes.json') -Raw | ConvertFrom-Json
$pitchVoice = New-Object -ComObject SAPI.SpVoice
$pitchTokens = $pitchVoice.GetVoices()
for ($pitchIndex=0; $pitchIndex -lt $pitchTokens.Count; $pitchIndex++) {
    if ($pitchTokens.Item($pitchIndex).GetDescription() -like '*Zira*') { $pitchVoice.Voice = $pitchTokens.Item($pitchIndex); break }
}
$pitchVoice.Rate = 0
$pitchVoice.Volume = 100
for ($pitchIndex=0; $pitchIndex -lt $pitchScenes.Count; $pitchIndex++) {
    $pitchWav = Join-Path $pitchDir ('voice-{0:d2}.wav' -f $pitchIndex)
    $pitchStream = New-Object -ComObject SAPI.SpFileStream
    $pitchStream.Format.Type = 22
    $pitchStream.Open($pitchWav, 3, $false)
    $pitchVoice.AudioOutputStream = $pitchStream
    [void]$pitchVoice.Speak($pitchScenes[$pitchIndex].say)
    $pitchStream.Close()
    Write-Output ('Saved narration {0}/{1}' -f ($pitchIndex+1), $pitchScenes.Count)
}
