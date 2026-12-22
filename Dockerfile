# The game in one image: the API, the SignalR hub and the built client, served from one origin.
# Build from the repository root: docker build -t geographygame .

# ---- client: the React app, built with an empty VITE_API_SERVER so it calls the site it was loaded from ----
FROM node:22-bookworm-slim AS client
WORKDIR /src/client
COPY GeographyGame/client/package.json GeographyGame/client/package-lock.json ./
RUN npm ci
COPY GeographyGame/client/ ./
RUN npm run build

# ---- server: publish the ASP.NET app without its own client build step ----
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS server
WORKDIR /src
COPY GeographyGame/GeographyGame.csproj GeographyGame/
COPY GeographyGame.Database/GeographyGame.Database.csproj GeographyGame.Database/
COPY GeographyGame.Games/GeographyGame.Games.csproj GeographyGame.Games/
RUN dotnet restore GeographyGame/GeographyGame.csproj
COPY GeographyGame/ GeographyGame/
COPY GeographyGame.Database/ GeographyGame.Database/
COPY GeographyGame.Games/ GeographyGame.Games/
RUN dotnet publish GeographyGame/GeographyGame.csproj -c Release -o /app --no-restore -p:SkipClientBuild=true

# ---- runtime ----
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=server /app ./
COPY --from=client /src/client/dist ./wwwroot
# Container Apps ends HTTPS at its ingress: Program.cs trusts its X-Forwarded-Proto and the last X-Forwarded-For hop.
# Don't set ASPNETCORE_FORWARDEDHEADERS_ENABLED as well: that adds a second pass, which would trust the hops a client
# wrote itself and let it pick the address the rate limits count.
ENV ASPNETCORE_HTTP_PORTS=8080
EXPOSE 8080
USER app
ENTRYPOINT ["dotnet", "GeographyGame.dll"]
