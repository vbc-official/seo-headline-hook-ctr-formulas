<#
.SYNOPSIS
PowerShell runner for standalone skill repository seo-headline-hook-ctr-formulas.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/seo-headline-hook-ctr-formulas'
)

$ErrorActionPreference = 'Stop'
$SkillId = '313'
$SkillSlug = 'seo-headline-hook-ctr-formulas'
$RepoUrl = 'https://github.com/vbc-official/seo-headline-hook-ctr-formulas.git'

$RequiredInputs = @(
    @{ Field = 'Core Asset & Payoff'; Detail = 'Summary of the article, email, landing page, or video and the single strongest takeaway or benefit.' },
    @{ Field = 'Target Channel & Constraints'; Detail = 'Channel (SERP title tag, newsletter subject + preview text, social post, or YouTube title) and character limits.' },
    @{ Field = 'Target Audience & Pain'; Detail = 'Who needs to click and what problem or desire they care about right now.' },
    @{ Field = 'Primary Keyword (if SEO)'; Detail = 'Exact or close-variant keyword required in the title tag.' }
)
$Checklist = @(
    '10+ categorized headline/subject-line variants with exact character counts.',
    'Top 2-3 A/B test recommendations with rationale.',
    'Matching 2-3 sentence opening hooks for each finalist.',
    'Clickbait-free accuracy and channel-length verification check.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Writing High-CTR Headlines, Email Subjects, and Opening Hooks'
            Category = 'SEO, Content & Copywriting'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
