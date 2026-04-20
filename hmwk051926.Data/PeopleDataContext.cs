using Microsoft.EntityFrameworkCore;

namespace hmwk051926.Data;

public class PeopleDataContext : DbContext
{
    private readonly string _connectionString;

    public PeopleDataContext(string connectionString)
    {
        _connectionString = connectionString;
    }

    // Support DI-based construction (AddDbContext / options pattern)
    public PeopleDataContext(DbContextOptions<PeopleDataContext> options)
        : base(options)
    {
    }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        // Only configure via connection string when options haven't been configured
        if (!optionsBuilder.IsConfigured && !string.IsNullOrEmpty(_connectionString))
        {
            optionsBuilder.UseSqlServer(_connectionString);
        }
    }
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        foreach (var relationship in modelBuilder.Model.GetEntityTypes().SelectMany(e => e.GetForeignKeys()))
        {
            relationship.DeleteBehavior = DeleteBehavior.Restrict;
        }
    }

    public DbSet<Person> People { get; set; }
    public DbSet<Car> Cars { get; set; }
}