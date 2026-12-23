using GeographyGame.Database.Models;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

namespace GeographyGame.Database;

public interface ISqlContext
{
    DbSet<Game> Games { get; set; }
    DbSet<Feedback> Feedback { get; set; }
    DbSet<Account> Accounts { get; set; }
    DbSet<Session> Sessions { get; set; }
    DbSet<Friend> Friends { get; set; }

    Microsoft.EntityFrameworkCore.Infrastructure.DatabaseFacade Database { get; }
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}

public class SqlContext(DbContextOptions<SqlContext> options) : DbContext(options), ISqlContext
{
    public DbSet<Game> Games { get; set; }
    public DbSet<Feedback> Feedback { get; set; }
    public DbSet<Account> Accounts { get; set; }
    public DbSet<Session> Sessions { get; set; }
    public DbSet<Friend> Friends { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Game>(e =>
        {
            e.OwnsMany(e => e.Events, e =>
            {
                e.Property(e => e.EventData)
                    .HasConversion(
                        v => JsonSerializer.Serialize(v),
                        v => JsonDocument.Parse(v)
                    )
                    .HasJsonPropertyName("EventData");
                // finds the games a player took part in, for their account
                e.HasIndex(e => e.Actor);
            });
        });

        modelBuilder.Entity<Account>(e =>
        {
            e.HasIndex(a => a.NormalizedUsername).IsUnique();
            // a friend link finds its owner
            e.HasIndex(a => a.FriendCode).IsUnique();
        });

        // the requests a player has been sent
        modelBuilder.Entity<Friend>(e => e.HasIndex(f => new { f.FriendId, f.Accepted }));

        // a player's sessions, to end them all when the password changes
        modelBuilder.Entity<Session>(e => e.HasIndex(s => s.UserId));

        modelBuilder.Entity<Feedback>(e =>
        {
            e.Property(f => f.Kind).HasConversion<string>().HasMaxLength(20);
            e.HasIndex(f => f.CreatedOn);
            e.HasIndex(f => new { f.UserId, f.CreatedOn });
        });
    }
}