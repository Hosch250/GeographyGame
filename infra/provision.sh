#!/usr/bin/env bash
# One-time Azure setup for one GeographyGame environment (dev or prod): a free serverless Azure SQL database and a
# Container App that scales to zero. Run it once per environment with the Azure CLI signed in (az login). Safe to
# read top to bottom before running; see infra/README.md for what to do before and after.
#
#   bash infra/provision.sh dev     # in the Pay-As-You-Go Dev/Test subscription
#   bash infra/provision.sh prod    # in the production subscription
#
# Required environment:
#   SUBSCRIPTION         name or id of the subscription for this environment; set explicitly so a changed CLI
#                        default can't put dev resources in production or the other way round
#   SQL_ADMIN_PASSWORD   password for the SQL admin login (12+ chars, upper, lower, digit, symbol)
#   GHCR_USER            GitHub user that owns the image
#   GHCR_TOKEN           GitHub token with read:packages, so the app can pull the private image
#   FEEDBACK_REVIEW_KEY  key for reading feedback (FeedbackEndpoints); use a different one per environment
# Optional (defaults below): LOCATION, RG, SQL_SERVER, DB, ENV_NAME, APP, SQL_ADMIN
set -euo pipefail

STAGE=${1:-}
case "$STAGE" in
  dev | prod) ;;
  *) echo "usage: bash infra/provision.sh dev|prod" >&2; exit 1 ;;
esac

LOCATION=${LOCATION:-eastus}
RG=${RG:-geographygame-$STAGE}
SQL_SERVER=${SQL_SERVER:-geographygame-$STAGE-sql-$RANDOM}   # must be globally unique
DB=${DB:-GeographyGame}
ENV_NAME=${ENV_NAME:-geographygame-$STAGE-env}
APP=${APP:-geographygame-$STAGE}
SQL_ADMIN=${SQL_ADMIN:-ggadmin}

: "${SUBSCRIPTION:?set SUBSCRIPTION to the subscription for $STAGE}"
: "${SQL_ADMIN_PASSWORD:?set SQL_ADMIN_PASSWORD}"
: "${GHCR_USER:?set GHCR_USER}"
: "${GHCR_TOKEN:?set GHCR_TOKEN}"
: "${FEEDBACK_REVIEW_KEY:?set FEEDBACK_REVIEW_KEY}"

az account set --subscription "$SUBSCRIPTION"
echo "== $STAGE in subscription: $(az account show --query name -o tsv)"

az extension add --name containerapp --upgrade -y -o none
az provider register -n Microsoft.App --wait -o none

echo "== resource group $RG ($LOCATION)"
az group create -n "$RG" -l "$LOCATION" -o none

echo "== SQL server $SQL_SERVER and free database $DB"
az sql server create -g "$RG" -n "$SQL_SERVER" -l "$LOCATION" \
  --admin-user "$SQL_ADMIN" --admin-password "$SQL_ADMIN_PASSWORD" -o none
# 0.0.0.0 is Azure's "allow Azure services" rule, which lets the Container App connect
az sql server firewall-rule create -g "$RG" -s "$SQL_SERVER" -n AllowAzureServices \
  --start-ip-address 0.0.0.0 --end-ip-address 0.0.0.0 -o none
# The free offer: serverless, 100k vCore-seconds and 32 GB a month. When the month's allowance runs out the
# database pauses until the next month instead of billing.
az sql db create -g "$RG" -s "$SQL_SERVER" -n "$DB" \
  --edition GeneralPurpose --compute-model Serverless --family Gen5 --capacity 2 \
  --use-free-limit --free-limit-exhaustion-behavior AutoPause \
  --backup-storage-redundancy Local -o none

CONNECTION="Server=tcp:$SQL_SERVER.database.windows.net,1433;Initial Catalog=$DB;User ID=$SQL_ADMIN;Password=$SQL_ADMIN_PASSWORD;Encrypt=True;TrustServerCertificate=False;Connect Timeout=60;"

echo "== Container Apps environment $ENV_NAME (no Log Analytics: it bills per GB; live log streaming still works)"
az containerapp env create -g "$RG" -n "$ENV_NAME" -l "$LOCATION" --logs-destination none -o none

echo "== Container App $APP (placeholder image until the first deploy)"
az containerapp create -g "$RG" -n "$APP" --environment "$ENV_NAME" \
  --image mcr.microsoft.com/k8se/quickstart:latest \
  --target-port 8080 --ingress external --transport auto \
  --min-replicas 0 --max-replicas 1 --cpu 0.25 --memory 0.5Gi \
  --secrets "db=$CONNECTION" "review-key=$FEEDBACK_REVIEW_KEY" \
  --env-vars "ConnectionStrings__Database=secretref:db" "Feedback__ReviewKey=secretref:review-key" -o none
# The quickstart image listens on 80; the deploy workflow moves the port to 8080 with the first real image
az containerapp ingress update -g "$RG" -n "$APP" --target-port 80 -o none
az containerapp registry set -g "$RG" -n "$APP" --server ghcr.io --username "$GHCR_USER" --password "$GHCR_TOKEN" -o none

FQDN=$(az containerapp show -g "$RG" -n "$APP" --query properties.configuration.ingress.fqdn -o tsv)

cat <<DONE

Done: $STAGE
  App URL:              https://$FQDN
  SQL server:           $SQL_SERVER
  Resource group:       $RG
  Container App:        $APP

Next (infra/README.md), in the GitHub environment "$([ "$STAGE" = dev ] && echo development || echo production)":
  1. Secret DB_CONNECTION_STRING:
       $CONNECTION
  2. Variables AZURE_RESOURCE_GROUP=$RG, AZURE_SQL_SERVER=$SQL_SERVER, AZURE_CONTAINER_APP=$APP
DONE
