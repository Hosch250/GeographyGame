# Deploying GeographyGame

The game runs as one container on **Azure Container Apps**: the API, the SignalR hub and the built client, all on
one origin. The data lives in a **free serverless Azure SQL database**. At low traffic both stay inside their free
allowances, so the bill is $0 apart from an optional domain.

| Piece | Where | Cost at low traffic |
|---|---|---|
| App | Azure Container Apps, consumption plan, 0–1 replicas | Free grant: ~180k vCPU-seconds, 2M requests a month |
| Database | Azure SQL Database free offer | Free: 100k vCore-seconds, 32 GB a month; pauses instead of billing |
| Images | GitHub Container Registry (private) | Free |
| Build and deploy | GitHub Actions ([deploy.yml](../.github/workflows/deploy.yml)) | Free minutes |
| HTTPS | Container Apps managed certificate | Free |

**Cold starts.** After a quiet spell the app scales to zero, and the database pauses after about an hour idle. The
first visitor then waits a few seconds for the container and up to a minute for the database to resume. The
client shows "Loading game…" and SignalR reconnects by itself. To remove the wait later, set `--min-replicas 1`
(a few dollars a month) or move to App Service B1 (~$13 a month).

**One replica at most.** SignalR keeps each game's connections in memory, so the app must not scale past one
replica without adding a backplane (Azure SignalR Service or Redis).

## One-time setup

1. **Budget alert first.** In the Azure portal, open *Cost Management → Budgets* for the subscription and add a
   budget of $1 a month with an email alert at 100%.

2. **Provision Azure.** From a bash shell with the Azure CLI signed in (`az login`):

   ```bash
   export SQL_ADMIN_PASSWORD='…'      # 12+ characters: upper, lower, digit, symbol
   export GHCR_USER='<github user>'
   export GHCR_TOKEN='<token with read:packages>'   # lets the app pull the private image
   export FEEDBACK_REVIEW_KEY='…'     # key for reading player feedback
   bash infra/provision.sh
   ```

   It prints the app URL, the SQL server name and the connection string. The app shows a placeholder page until
   the first deploy.

3. **Let GitHub Actions deploy** (OpenID Connect, no stored Azure password). Replace `OWNER/REPO`:

   ```bash
   SUB=$(az account show --query id -o tsv)
   APP_ID=$(az ad app create --display-name geographygame-deploy --query appId -o tsv)
   az ad sp create --id "$APP_ID" -o none
   az ad app federated-credential create --id "$APP_ID" --parameters '{
     "name": "github-production",
     "issuer": "https://token.actions.githubusercontent.com",
     "subject": "repo:OWNER/REPO:environment:production",
     "audiences": ["api://AzureADTokenExchange"]
   }'
   az role assignment create --assignee "$APP_ID" --role Contributor \
     --scope "/subscriptions/$SUB/resourceGroups/geographygame" -o none
   echo "AZURE_CLIENT_ID=$APP_ID  AZURE_TENANT_ID=$(az account show --query tenantId -o tsv)  AZURE_SUBSCRIPTION_ID=$SUB"
   ```

4. **In the GitHub repository** (*Settings → Environments*), create an environment named `production` and add:

   | Kind | Name | Value |
   |---|---|---|
   | Secret | `AZURE_CLIENT_ID` | from step 3 |
   | Secret | `AZURE_TENANT_ID` | from step 3 |
   | Secret | `AZURE_SUBSCRIPTION_ID` | from step 3 |
   | Secret | `DB_CONNECTION_STRING` | printed by step 2 |
   | Variable | `AZURE_RESOURCE_GROUP` | `geographygame` |
   | Variable | `AZURE_SQL_SERVER` | printed by step 2 |
   | Variable | `AZURE_CONTAINER_APP` | `geographygame` |

5. **First deploy.** Run the *Deploy* workflow (*Actions → Deploy → Run workflow*), or push to `main`. It:
   - runs the client lint and build, and the .NET tests;
   - builds the image and pushes it to `ghcr.io/<owner>/geographygame:<commit>`;
   - applies the EF Core migrations, opening the database firewall to the runner only for that step;
   - rolls out the new image.

6. **Custom domain (optional).** Add a CNAME from your domain to the app's `*.azurecontainerapps.io` name and a TXT
   record `asuid.<subdomain>` with the app's domain verification ID, then:

   ```bash
   az containerapp hostname add -g geographygame -n geographygame --hostname play.example.com
   az containerapp hostname bind -g geographygame -n geographygame --hostname play.example.com \
     --environment geographygame-env --validation-method CNAME
   ```

## Day to day

- **Logs:** `az containerapp logs show -g geographygame -n geographygame --follow`. The environment has no Log
  Analytics workspace (it bills per GB), so there's live streaming but no log history.
- **Roll back:** `az containerapp update -g geographygame -n geographygame --image ghcr.io/<owner>/geographygame:<older commit>`.
  Migrations don't roll back with it; a migration that drops data needs its own plan.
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
