<#
.SYNOPSIS
One-time Azure setup for one GeographyGame environment (dev or prod).

.DESCRIPTION
Creates a free serverless Azure SQL database and a Container App that scales to zero, in the subscription named
for the environment. Run it once per environment with the Azure CLI signed in (az login). Safe to read top to
bottom before running; see infra/README.md for what to do before and after.

Nothing uses a SQL password. The SQL server accepts only Microsoft Entra sign-ins, with the account running this
script as its admin. The app signs in with its own managed identity, and GitHub's deploy identity (made by
github-login.ps1) runs the migrations. Those two need database users, which only an admin connected to the
database can create: the script prints the SQL to run once.

The two secrets it needs are read from environment variables when set (GHCR_TOKEN, FEEDBACK_REVIEW_KEY) and
otherwise asked for without echoing, so they stay out of the command history.

.EXAMPLE
.\infra\provision.ps1 -Stage dev -Subscription 'Pay-As-You-Go Dev/Test' -GhcrUser octocat

.EXAMPLE
.\infra\provision.ps1 -Stage prod -Subscription 'Azure subscription' -GhcrUser octocat
#>
[CmdletBinding()]
param(
    # dev or prod: names every resource and picks the GitHub environment
    [Parameter(Mandatory)][ValidateSet('dev', 'prod')][string]$Stage,
    # Name or id of the subscription for this environment. Required, so a changed CLI default can't put dev
    # resources in production or the other way round.
    [Parameter(Mandatory)][string]$Subscription,
    # GitHub user that owns the image
    [Parameter(Mandatory)][string]$GhcrUser,
    [string]$Location = 'eastus',
    [string]$ResourceGroup = "geographygame-$Stage",
    # must be globally unique
    [string]$SqlServer = "geographygame-$Stage-sql-$(Get-Random -Maximum 32768)",
    [string]$Database = 'GeographyGame',
    [string]$EnvironmentName = "geographygame-$Stage-env",
    [string]$App = "geographygame-$Stage",
    # the identity github-login.ps1 makes for GitHub Actions; it runs the migrations
    [string]$DeployIdentity = "geographygame-deploy-$Stage"
)

$ErrorActionPreference = 'Stop'

# az is a .cmd script on Windows: stop on its failures, which PowerShell doesn't do by itself for native commands
function Invoke-AzChecked {
    & az @args
    if ($LASTEXITCODE -ne 0) {
        throw "az $($args[0..2] -join ' ') failed (exit code $LASTEXITCODE)"
    }
}

function Get-Secret([string]$Name, [string]$Prompt) {
    $value = [Environment]::GetEnvironmentVariable($Name)
    if (-not $value) {
        $secure = Read-Host -Prompt $Prompt -AsSecureString
        $value = [Runtime.InteropServices.Marshal]::PtrToStringBSTR([Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure))
    }
    if (-not $value) {
        throw "$Name is required"
    }
    # az.cmd runs through cmd.exe, which would act on these characters even inside an argument
    if ($value -match '[&|<>^%"]') {
        throw "$Name can't contain & | < > ^ % or a double quote: cmd.exe, which runs az on Windows, mangles them"
    }
    return $value
}

$ghcrToken = Get-Secret 'GHCR_TOKEN' 'GitHub token with read:packages'
$reviewKey = Get-Secret 'FEEDBACK_REVIEW_KEY' "Feedback review key for $Stage"

Invoke-AzChecked account set --subscription $Subscription
Write-Host "== $Stage in subscription: $(az account show --query name -o tsv)"

# the signed-in account becomes the SQL server's admin
$adminId = az ad signed-in-user show --query id -o tsv
$adminName = az ad signed-in-user show --query userPrincipalName -o tsv
if (-not $adminId) {
    throw 'Could not read the signed-in account: run az login with your own account (not a service principal)'
}

Invoke-AzChecked extension add --name containerapp --upgrade -y -o none
Invoke-AzChecked provider register -n Microsoft.App --wait -o none

Write-Host "== resource group $ResourceGroup ($Location)"
Invoke-AzChecked group create -n $ResourceGroup -l $Location -o none

Write-Host "== SQL server $SqlServer (Entra sign-in only, admin $adminName) and free database $Database"
Invoke-AzChecked sql server create -g $ResourceGroup -n $SqlServer -l $Location `
    --enable-ad-only-auth --external-admin-principal-type User `
    --external-admin-name $adminName --external-admin-sid $adminId -o none
# 0.0.0.0 is Azure's "allow Azure services" rule, which lets the Container App connect
Invoke-AzChecked sql server firewall-rule create -g $ResourceGroup -s $SqlServer -n AllowAzureServices `
    --start-ip-address 0.0.0.0 --end-ip-address 0.0.0.0 -o none
# The free offer: serverless, 100k vCore-seconds and 32 GB a month. When the month's allowance runs out the
# database pauses until the next month instead of billing.
Invoke-AzChecked sql db create -g $ResourceGroup -s $SqlServer -n $Database `
    --edition GeneralPurpose --compute-model Serverless --family Gen5 --capacity 2 `
    --use-free-limit --free-limit-exhaustion-behavior AutoPause `
    --backup-storage-redundancy Local -o none

# no password: the app signs in as its system-assigned managed identity
$connection = "Server=tcp:$SqlServer.database.windows.net,1433;Initial Catalog=$Database;Authentication=Active Directory Managed Identity;Encrypt=True;Connect Timeout=60;"

Write-Host "== Container Apps environment $EnvironmentName (no Log Analytics: it bills per GB; live log streaming still works)"
Invoke-AzChecked containerapp env create -g $ResourceGroup -n $EnvironmentName -l $Location --logs-destination none -o none

Write-Host "== Container App $App with its own managed identity (placeholder image until the first deploy)"
Invoke-AzChecked containerapp create -g $ResourceGroup -n $App --environment $EnvironmentName `
    --image mcr.microsoft.com/k8se/quickstart:latest `
    --target-port 80 --ingress external --transport auto `
    --min-replicas 0 --max-replicas 1 --cpu 0.25 --memory 0.5Gi `
    --system-assigned `
    --secrets "review-key=$reviewKey" `
    --env-vars "ConnectionStrings__Database=$connection" 'Feedback__ReviewKey=secretref:review-key' -o none
# The quickstart image listens on 80; the deploy workflow moves the port to 8080 with the first real image
Invoke-AzChecked containerapp registry set -g $ResourceGroup -n $App --server ghcr.io `
    --username $GhcrUser --password $ghcrToken -o none

$fqdn = az containerapp show -g $ResourceGroup -n $App --query properties.configuration.ingress.fqdn -o tsv
$githubEnvironment = if ($Stage -eq 'dev') { 'development' } else { 'production' }

Write-Host @"

Done: $Stage
  App URL:              https://$fqdn
  SQL server:           $SqlServer (admin: $adminName)
  Resource group:       $ResourceGroup
  Container App:        $App

Next (infra/README.md):
  1. The deploy login:
       .\infra\github-login.ps1 -Stage $Stage -Subscription '$Subscription' -Repo OWNER/REPO
  2. In the GitHub environment "$githubEnvironment", the variables
       AZURE_RESOURCE_GROUP=$ResourceGroup  AZURE_SQL_SERVER=$SqlServer  AZURE_CONTAINER_APP=$App
  3. Database users, once github-login.ps1 has run: open the database $Database in the Azure portal, choose
     Query editor, sign in with your account (allow your IP if it asks), and run:

       CREATE USER [$App] FROM EXTERNAL PROVIDER;
       ALTER ROLE db_datareader ADD MEMBER [$App];
       ALTER ROLE db_datawriter ADD MEMBER [$App];
       CREATE USER [$DeployIdentity] FROM EXTERNAL PROVIDER;
       ALTER ROLE db_owner ADD MEMBER [$DeployIdentity];

     The app reads and writes game data; the deploy identity also changes the schema when it runs migrations.
"@
