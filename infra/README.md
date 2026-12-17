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

Do these steps once for development now, and again for production when it's time. `STAGE` is `dev` or `prod`.

1. **Budget alert first.** Neither subscription has a spending limit. In the Azure portal, open *Cost Management →
   Budgets* for the subscription and add a budget of $1 a month with an email alert at 100%.

2. **Provision Azure.** From a bash shell with the Azure CLI signed in (`az login`):

   ```bash
   export SUBSCRIPTION='Pay-As-You-Go Dev/Test'   # production: 'Azure subscription'
   export SQL_ADMIN_PASSWORD='…'                  # 12+ characters: upper, lower, digit, symbol
   export GHCR_USER='<github user>'
   export GHCR_TOKEN='<token with read:packages>' # lets the app pull the private image
   export FEEDBACK_REVIEW_KEY='…'                 # key for reading player feedback; one per environment
   bash infra/provision.sh dev                    # production: prod
   ```

   It prints the app URL, the SQL server name and the connection string (password included, so clear the
   terminal afterwards). The app shows a placeholder page until the first deploy. If the free database is
   refused on the subscription, replace the `--use-free-limit` options with `--edition Basic` (about $5 a month).

3. **Let GitHub Actions deploy** (OpenID Connect, no stored Azure password). Each environment gets its own Azure
   identity, allowed into its own resource group only. Replace `OWNER/REPO`:

   ```bash
   STAGE=dev; GH_ENV=development                  # production: STAGE=prod; GH_ENV=production
   az account set --subscription "$SUBSCRIPTION"
   SUB=$(az account show --query id -o tsv)
   APP_ID=$(az ad app create --display-name "geographygame-deploy-$STAGE" --query appId -o tsv)
   az ad sp create --id "$APP_ID" -o none
   az ad app federated-credential create --id "$APP_ID" --parameters "{
     \"name\": \"github-$GH_ENV\",
     \"issuer\": \"https://token.actions.githubusercontent.com\",
     \"subject\": \"repo:OWNER/REPO:environment:$GH_ENV\",
     \"audiences\": [\"api://AzureADTokenExchange\"]
   }"
   az role assignment create --assignee "$APP_ID" --role Contributor \
     --scope "/subscriptions/$SUB/resourceGroups/geographygame-$STAGE" -o none
   echo "AZURE_CLIENT_ID=$APP_ID  AZURE_TENANT_ID=$(az account show --query tenantId -o tsv)  AZURE_SUBSCRIPTION_ID=$SUB"
   ```

4. **In the GitHub repository** (*Settings → Environments*), create the environment (`development` or
   `production`) and add:

   | Kind | Name | Value |
   |---|---|---|
   | Secret | `AZURE_CLIENT_ID` | from step 3 |
   | Secret | `AZURE_TENANT_ID` | from step 3 |
   | Secret | `AZURE_SUBSCRIPTION_ID` | from step 3 |
   | Secret | `DB_CONNECTION_STRING` | printed by step 2 |
   | Variable | `AZURE_RESOURCE_GROUP` | `geographygame-dev` or `geographygame-prod` |
   | Variable | `AZURE_SQL_SERVER` | printed by step 2 |
   | Variable | `AZURE_CONTAINER_APP` | `geographygame-dev` or `geographygame-prod` |

   For `production`, also turn on *Required reviewers* (yourself), so a production deploy waits for a click.

5. **First deploy.** Development: push to `main`, or run *Actions → Deploy → Run workflow* with `development`.
   Production: run it with `production`. Each run:
   - runs the client lint and build, and the .NET tests;
   - builds the image and pushes it to `ghcr.io/<owner>/geographygame:<commit>`;
   - applies the EF Core migrations to that environment's database, opening its firewall to the runner only for
     that step;
   - rolls out the new image.

6. **Custom domain (optional, usually production only).** Add a CNAME from your domain to the app's
   `*.azurecontainerapps.io` name and a TXT record `asuid.<subdomain>` with the app's domain verification ID, then:

   ```bash
   az containerapp hostname add -g geographygame-prod -n geographygame-prod --hostname play.example.com
   az containerapp hostname bind -g geographygame-prod -n geographygame-prod --hostname play.example.com \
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

## Building the image locally

```bash
docker build -t geographygame .
docker run --rm -p 8080:8080 \
  -e ConnectionStrings__Database='Server=host.docker.internal,1433;Initial Catalog=GeographyGame;User ID=…;Password=…;TrustServerCertificate=True' \
  geographygame
```

The client in the image is built with no `VITE_API_SERVER`, so it calls the site it was loaded from; local
`.env*.local` files are kept out of the build.
