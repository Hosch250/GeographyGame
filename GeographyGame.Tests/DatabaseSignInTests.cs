using Microsoft.Data.SqlClient;

namespace GeographyGame.Tests;

/// <summary>The deployed site and its migrations sign in to Azure SQL without a password.</summary>
public class DatabaseSignInTests
{
    [Theory]
    [InlineData(SqlAuthenticationMethod.ActiveDirectoryManagedIdentity)] // The site (infra/provision.ps1)
    [InlineData(SqlAuthenticationMethod.ActiveDirectoryDefault)] // The migrations (deploy-environment.yml)
    public void The_azure_sign_in_methods_have_a_provider(SqlAuthenticationMethod method) =>
        Assert.NotNull(SqlAuthenticationProvider.GetProvider(method));
}
