using GeographyGame.Database.Models;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

namespace GeographyGame.Games.Database;

public interface ISqlContext
{
    DbSet<Game> Games { get; set; }

    Microsoft.EntityFrameworkCore.Infrastructure.DatabaseFacade Database { get; }
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}

public class SqlContext(DbContextOptions<SqlContext> options) : DbContext(options), ISqlContext
{
    public DbSet<Game> Games { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Game>(e =>
        {
            e.OwnsMany(e => e.Events, e => e.Property(e => e.EventData)
                .HasConversion(
                    v => JsonSerializer.Serialize(v),
                    v => JsonDocument.Parse(v)
                )
                .HasJsonPropertyName("EventData"));
        });
    }
}