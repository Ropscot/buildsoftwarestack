$ErrorActionPreference = 'Stop'
$dir = 'C:\Users\rhamm\Documents\Strata\Workspace\buildsoftwarestack\data'
$spill = 'C:\Users\rhamm\AppData\Local\Temp\dsh-spill-FyrWJI\session-0429a47b89fb\ab5c57adacff-job_output.txt'

# --- 1. Parse spill (strip header, repair truncated tail) ---
$raw = Get-Content $spill -Raw
$json = $raw.Substring($raw.IndexOf('['))
$idx = $json.LastIndexOf('"sources"')
if ($idx -lt 0) { throw 'sources key not found' }
$head = $json.Substring(0, $idx).TrimEnd().TrimEnd(',')
$fixed = $head + "`n  }`n]"
$new = $fixed | ConvertFrom-Json
"Spill objects parsed: $($new.Count) -> $(($new | ForEach-Object { $_.slug }) -join ', ')"

# --- 2. Transform new objects to final schema ---
$websites = @{
    buildxact = 'https://www.buildxact.com'
    jobtread  = 'https://www.jobtread.com'
    buildbook = 'https://www.buildbook.com'
    buildern  = 'https://www.buildern.com'
    knowify   = 'https://www.knowify.com'
    simpro    = 'https://www.simpro.com'
    projul    = 'https://projul.com'
    buildops  = 'https://www.buildops.com'
    proline   = 'https://www.proline.app'
}
foreach ($o in $new) {
    foreach ($p in 'ratingSource','pricingConfidence','alive','sources','extraNotes') {
        if ($o.PSObject.Properties.Name -contains $p) { $o.PSObject.Properties.Remove($p) }
    }
    if ($o.pricing.starting -is [string]) {
        $o.pricing.starting = [int]($o.pricing.starting -replace '[^\d]','')
    }
    if ($o.affiliate -and $o.affiliate.program -eq 'none') { $o.affiliate = $null }
    $o | Add-Member -NotePropertyName website -NotePropertyValue $websites[$o.slug]
}

# --- 3. Recovered 5 + CF ---
$rec = Get-Content "$dir\_recovered5.json" -Raw | ConvertFrom-Json
$cf  = Get-Content "$dir\_cf.json" -Raw | ConvertFrom-Json
$roofr = Get-Content "$dir\_roofr.json" -Raw | ConvertFrom-Json
foreach ($o in $rec) {
    if ($o.affiliate -and $o.affiliate.program -like 'none*') { $o.affiliate = $null }
}

# --- 4. Assemble ---
$vendors = @()
$vendors += $rec
$vendors += $cf
$vendors += $new
$vendors += $roofr

$out = [ordered]@{
    _meta = [ordered]@{
        note = 'Pricing verified or flagged as of 2026-12-31. Quote-based vendors publish no numbers — every known data point lives in the pricing note. Ratings are G2/Capterra consensus; flagged in research-notes.md where vendor-claimed. Sources and affiliate findings per vendor are in research-notes.md.'
        updated = '2026-12-31'
    }
    vendors = $vendors
}
$jsonOut = $out | ConvertTo-Json -Depth 30
[System.IO.File]::WriteAllText("$dir\vendors.json", $jsonOut, [System.Text.UTF8Encoding]::new($false))
"Vendors written: $($vendors.Count)"
($vendors | ForEach-Object { $_.slug }) -join ', '
$aff = ($vendors | Where-Object { $_.affiliate }).Count
"Affiliate programs: $aff"
$quote = ($vendors | Where-Object { $_.pricing.model -eq 'quote-based' } | ForEach-Object { $_.slug }) -join ', '
"Quote-based: $quote"