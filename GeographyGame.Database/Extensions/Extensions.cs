using GeographyGame.Games.Database;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace GeographyGame.Database.Extensions;

public static class Extensions
{
    public static IServiceCollection AddDatabase(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddDbContext<ISqlContext, SqlContext>(
            options =>
                options.UseSqlServer(
                    configuration.GetConnectionString("Database"),
                    options => options
                        .EnableRetryOnFailure()
                        .MigrationsAssembly("GeographyGame")
                ),
            ServiceLifetime.Transient
        );

        return services;
    }
}
