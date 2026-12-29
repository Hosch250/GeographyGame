# Deploying GeographyGame

The game runs as one container on **Azure Container Apps**: the API, the SignalR hub and the built client, all on
one origin. The data lives in a **free serverless Azure SQL database**. At low traffic both stay inside their free
allowances, so the bill is $0 apart from an optional domain.

There are two environments, each with its own subscription, resources, database and GitHub secrets:

| | Development | Production |
|---|---|---|
| Subscription | Pay-As-You-Go Dev/Test | Azure subscription (pay-as-you-go) |
| Azure names | `geographygame-dev` (resource group and app) | `geographygame-prod` |
| GitHub environment | `development` | `production` |
| Deploys | every push to `main` | by hand: *Actions → Deploy → Run workflow → production* |

The Dev/Test subscription is for development and testing only, and everyone working in it needs an active Visual
Studio subscription. Don't put the public game there.

| Piece | Where | Cost at low traffic |
|---|---|---|
| App | Azure Container Apps, consumption plan, 0–1 replicas | Free grant per subscription: ~180k vCPU-seconds, 2M requests a month |
| Database | Azure SQL Database free offer | Free: 100k vCore-seconds, 32 GB a month; pauses instead of billing |
| Images | GitHub Container Registry (private), shared by both | Free |
| Build and deploy | GitHub Actions ([deploy.yml](../.github/workflows/deploy.yml)) | Free minutes |
| HTTPS | Container Apps managed certificate | Free |

**Cold starts.** After a quiet spell the app scales to zero, and the database pauses after about an hour idle. The
first visitor then waits a few seconds for the container and up to a minute for the database to resume. The
client shows "Loading game…" and SignalR reconnects by itself. To remove the wait in production later, set
`--min-replicas 1` (a few dollars a month) or move to App Service B1 (~$13 a month).

**One replica at most.** SignalR keeps each game's connections in memory, so the app must not scale past one
replica without adding a backplane (Azure SignalR Service or Redis).

## Setting up an environment

Do these steps once for development now, and again for production when it's time. The commands are PowerShell
(Windows PowerShell 5.1 or PowerShell 7), run from the repository root with the Azure CLI signed in (`az login`).
If Windows refuses to run the scripts, start them with `powershell -ExecutionPolicy Bypass -File .\infra\<script>.ps1 …`.

1. **Budget alert first.** Neither subscription has a spending limit. In the Azure portal, open *Cost Management →
   Budgets* for the subscription and add a budget of $1 a month with an email alert at 100%.

2. **Provision Azure** with [provision.ps1](provision.ps1):

   ```powershell
   # development
   .\infra\provision.ps1 -Stage dev -Subscription 'Pay-As-You-Go Dev/Test' -GhcrUser <github user>
   # production, later
   .\infra\provision.ps1 -Stage prod -Subscription 'Azure subscription' -GhcrUser <github user>
   ```

   There's no SQL password. The SQL server accepts only Microsoft Entra sign-ins, and the account you're signed in
   with becomes its admin, so you connect to the database (SSMS, Azure Data Studio, the portal's query editor) as
   yourself. The app gets its own managed identity, and GitHub's deploy identity (step 3) runs the migrations.

   The script asks for two secrets without echoing them:
   - a GitHub token with `read:packages`, so the app can pull the private image;
   - a key for reading player feedback, different for each environment.

   They can't contain `& | < > ^ %` or `"`, because `az` runs through cmd.exe on Windows. To skip the prompts, set
   `$env:GHCR_TOKEN` and `$env:FEEDBACK_REVIEW_KEY` first.

   It prints the app URL, the SQL server name, and the SQL for step 5. The app shows a placeholder page until the
   first deploy. If the free database is refused on the subscription, replace the `--use-free-limit` options in
   the script with `--edition Basic` (about $5 a month).

3. **Let GitHub Actions deploy** (OpenID Connect, no stored Azure password) with
   [github-login.ps1](github-login.ps1). Each environment gets its own Azure identity, allowed into its own resource
   group only:

   ```powershell
   .\infra\github-login.ps1 -Stage dev -Subscription 'Pay-As-You-Go Dev/Test' -Repo <owner>/<repo>
   ```

   It prints the three Azure secrets for the GitHub environment. Running it again reuses what it made.

4. **In the GitHub repository** (*Settings → Environments*), create the environment (`development` or
   `production`) and add:

   | Kind | Name | Value |
   |---|---|---|
   | Secret | `AZURE_CLIENT_ID` | from step 3 |
   | Secret | `AZURE_TENANT_ID` | from step 3 |
   | Secret | `AZURE_SUBSCRIPTION_ID` | from step 3 |
   | Variable | `AZURE_RESOURCE_GROUP` | `geographygame-dev` or `geographygame-prod` |
   | Variable | `AZURE_SQL_SERVER` | printed by step 2 |
   | Variable | `AZURE_CONTAINER_APP` | `geographygame-dev` or `geographygame-prod` |
   | Variable (optional) | `AZURE_SQL_DATABASE` | only if you changed the database name from `GeographyGame` |

   For `production`, also turn on *Required reviewers* (yourself), so a production deploy waits for a click.

   Once for the repository, also create an environment named `core-tests` with *Required reviewers* (yourself) and
   nothing else. Leave *Prevent self-review* off, or you can't approve your own pushes. Deploys fail without it
   whenever the core tests change.

5. **Database users.** The app's identity and the deploy identity need users in the database, and only an admin
   connected to the database can create them (the Azure CLI can't). Once step 3 has run: in the Azure portal,
   open the database, choose *Query editor*, sign in with your account (allow your IP address if it asks), and
   run the SQL that step 2 printed. For dev it is:

   ```sql
   CREATE USER [geographygame-dev] FROM EXTERNAL PROVIDER;
   ALTER ROLE db_datareader ADD MEMBER [geographygame-dev];
   ALTER ROLE db_datawriter ADD MEMBER [geographygame-dev];
   CREATE USER [geographygame-deploy-dev] FROM EXTERNAL PROVIDER;
   ALTER ROLE db_owner ADD MEMBER [geographygame-deploy-dev];
   ```

   The app can read and write game data; the deploy identity can also change the schema, which migrations need.
   Allowing your IP address adds a firewall rule for it; delete it afterwards under the SQL server's
   *Networking* page if you don't want it kept.

6. **First deploy.** Development: push to `main`, or run *Actions → Deploy → Run workflow* with `development`.
   Production: run it with `production`. Each run:
   - runs the client lint and build, and the .NET tests;
   - builds the image and pushes it to `ghcr.io/<owner>/geographygame:<commit>`;
   - applies the EF Core migrations to that environment's database, opening its firewall to the runner only for
     that step;
   - rolls out the new image.

7. **Custom domain (optional, usually production only).** Add a CNAME from your domain to the app's
   `*.azurecontainerapps.io` name and a TXT record `asuid.<subdomain>` with the app's domain verification ID, then:

   ```powershell
   az containerapp hostname add -g geographygame-prod -n geographygame-prod --hostname play.example.com
   az containerapp hostname bind -g geographygame-prod -n geographygame-prod --hostname play.example.com `
     --environment geographygame-prod-env --validation-method CNAME
   ```

## Day to day

Commands use dev; swap in `prod` for production.

- **Logs:** `az containerapp logs show -g geographygame-dev -n geographygame-dev --follow`. The environments have
  no Log Analytics workspace (it bills per GB), so there's live streaming but no log history.
- **Roll back:** `az containerapp update -g geographygame-dev -n geographygame-dev --image ghcr.io/<owner>/geographygame:<older commit>`.
  Migrations don't roll back with it; a migration that drops data needs its own plan.
- **Promote:** a production deploy rebuilds from the commit you run it on, so run it on the `main` commit that dev
  has been running.
- **Backups:** Azure SQL keeps 7 days of point-in-time restore, included in the free offer.
- **Database allowance:** if a month's free vCore-seconds run out, the database pauses until the 1st. The portal's
  database overview shows how much is left.

## Changing the core tests

`GeographyGame.CoreTests` holds the rules players are told. When anything in it changes, the Deploy run stops after the
tests pass and waits for you, even though they passed.

1. Open the run under *Actions*. Its summary shows what changed since the version you last approved.
2. Choose *Review deployments*, tick `core-tests`, then *Approve and deploy*, or *Reject* to fail the run.

Until you approve, later pushes wait too, even ones that don't touch the core tests. After a rejection, the next run asks
again unless the folder is back to the approved version.

## Building the image locally

```powershell
docker build -t geographygame .
docker run --rm -p 8080:8080 `
  -e 'ConnectionStrings__Database=Server=host.docker.internal,1433;Initial Catalog=GeographyGame;User ID=…;Password=…;TrustServerCertificate=True' `
  geographygame
```

The client in the image is built with no `VITE_API_SERVER`, so it calls the site it was loaded from; local
`.env*.local` files are kept out of the build.
