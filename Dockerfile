# The game in one image: the API, the SignalR hub and the built client, served from one origin.
# Build from the repository root: docker build -t geographygame .

FROM mcr.microsoft.com/dotnet/sdk:11.0 AS build
WORKDIR /src
COPY GeographyGame/GeographyGame.csproj GeographyGame/
COPY GeographyGame.Client/GeographyGame.Client.csproj GeographyGame.Client/
COPY GeographyGame.Client.Play/GeographyGame.Client.Play.csproj GeographyGame.Client.Play/
COPY GeographyGame.Client.Shared/GeographyGame.Client.Shared.csproj GeographyGame.Client.Shared/
COPY GeographyGame.Database/GeographyGame.Database.csproj GeographyGame.Database/
COPY GeographyGame.Games/GeographyGame.Games.csproj GeographyGame.Games/
RUN dotnet restore GeographyGame/GeographyGame.csproj
COPY GeographyGame/ GeographyGame/
COPY GeographyGame.Client/ GeographyGame.Client/
COPY GeographyGame.Client.Play/ GeographyGame.Client.Play/
COPY GeographyGame.Client.Shared/ GeographyGame.Client.Shared/
COPY GeographyGame.Database/ GeographyGame.Database/
COPY GeographyGame.Games/ GeographyGame.Games/
RUN dotnet publish GeographyGame/GeographyGame.csproj -c Release -o /app --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:11.0
WORKDIR /app
COPY --from=build /app ./
# Container Apps ends HTTPS at its ingress: Program.cs trusts its X-Forwarded-Proto and the last X-Forwarded-For hop.
# Don't set ASPNETCORE_FORWARDEDHEADERS_ENABLED as well: that adds a second pass, which would trust the hops a client
# wrote itself and let it pick the address the rate limits count.
ENV ASPNETCORE_HTTP_PORTS=8080
EXPOSE 8080
USER app
ENTRYPOINT ["dotnet", "GeographyGame.dll"]
