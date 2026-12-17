<#
.SYNOPSIS
Lets GitHub Actions deploy one GeographyGame environment, with no stored Azure password.

.DESCRIPTION
Creates an Azure identity for the environment, trusts GitHub's sign-in (OpenID Connect) for the repository's
GitHub environment only, and lets the identity manage that environment's resource group and nothing else. Run it
after provision.ps1, once per environment. It prints the three secrets to add to the GitHub environment.

.EXAMPLE
.\infra\github-login.ps1 -Stage dev -Subscription 'Pay-As-You-Go Dev/Test' -Repo octocat/GeographyGame
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory)][ValidateSet('dev', 'prod')][string]$Stage,
    [Parameter(Mandatory)][string]$Subscription,
    # owner/name of the GitHub repository
    [Parameter(Mandatory)][ValidatePattern('^[\w.-]+/[\w.-]+$')][string]$Repo,
    [string]$ResourceGroup = "geographygame-$Stage"
)

$ErrorActionPreference = 'Stop'

function Invoke-AzChecked {
    & az @args
    if ($LASTEXITCODE -ne 0) {
        throw "az $($args[0..2] -join ' ') failed (exit code $LASTEXITCODE)"
    }
}

$githubEnvironment = if ($Stage -eq 'dev') { 'development' } else { 'production' }

Invoke-AzChecked account set --subscription $Subscription
$subscriptionId = az account show --query id -o tsv
$tenantId = az account show --query tenantId -o tsv

Write-Host "== Azure identity geographygame-deploy-$Stage"
# Running the script again reuses the identity: az ad app create would make a second one with the same name
$displayName = "geographygame-deploy-$Stage"
$appId = az ad app list --display-name $displayName --query '[0].appId' -o tsv
if (-not $appId) {
    $appId = az ad app create --display-name $displayName --query appId -o tsv
    if ($LASTEXITCODE -ne 0 -or -not $appId) {
        throw 'Could not create the app registration (your directory may not allow it)'
    }
}
$principal = az ad sp list --filter "appId eq '$appId'" --query '[0].id' -o tsv
if (-not $principal) {
    Invoke-AzChecked ad sp create --id $appId -o none
}

Write-Host "== trust GitHub for repo:$Repo, environment $githubEnvironment"
$credentialName = "github-$githubEnvironment"
$existing = az ad app federated-credential list --id $appId --query "[?name=='$credentialName'].name" -o tsv
if (-not $existing) {
    # The JSON goes through a file: Windows PowerShell strips the quotes from JSON passed to a native command.
    # WriteAllText writes UTF-8 without the byte-order mark that az's JSON reader rejects.
    $file = New-TemporaryFile
    try {
        $credential = @{
            name      = $credentialName
            issuer    = 'https://token.actions.githubusercontent.com'
            subject   = "repo:${Repo}:environment:$githubEnvironment"
            audiences = @('api://AzureADTokenExchange')
        } | ConvertTo-Json
        [IO.File]::WriteAllText($file.FullName, $credential)
        Invoke-AzChecked ad app federated-credential create --id $appId --parameters "@$($file.FullName)" -o none
    }
    finally {
        Remove-Item $file -ErrorAction SilentlyContinue
    }
}

Write-Host "== allow it to manage $ResourceGroup only"
Invoke-AzChecked role assignment create --assignee $appId --role Contributor `
    --scope "/subscriptions/$subscriptionId/resourceGroups/$ResourceGroup" -o none

Write-Host @"

Done. Add these secrets to the GitHub environment "$githubEnvironment":
  AZURE_CLIENT_ID        $appId
  AZURE_TENANT_ID        $tenantId
  AZURE_SUBSCRIPTION_ID  $subscriptionId

Then give it a database user (step 5 in infra/README.md): it runs the migrations as geographygame-deploy-$Stage.
"@
