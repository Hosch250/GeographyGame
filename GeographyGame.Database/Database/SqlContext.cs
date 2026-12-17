using GeographyGame.Database.Models;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

namespace GeographyGame.Database;

public interface ISqlContext
{
    DbSet<Game> Games { get; set; }
    DbSet<Feedback> Feedback { get; set; }

    Microsoft.EntityFrameworkCore.Infrastructure.DatabaseFacade Database { get; }
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}

public class SqlContext(DbContextOptions<SqlContext> options) : DbContext(options), ISqlContext
{
    public DbSet<Game> Games { get; set; }
    public DbSet<Feedback> Feedback { get; set; }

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

        modelBuilder.Entity<Feedback>(e =>
        {
            e.Property(f => f.Kind).HasConversion<string>().HasMaxLength(20);
            e.HasIndex(f => f.CreatedOn);
            e.HasIndex(f => new { f.UserId, f.CreatedOn });
        });
    }
}