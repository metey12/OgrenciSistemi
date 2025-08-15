using Microsoft.EntityFrameworkCore;
using OgrenciSistemi.Models;

namespace OgrenciSistemi.Data;

public class OgrDbContext : DbContext
{
    public OgrDbContext(DbContextOptions<OgrDbContext> options)
            : base(options) { }

    public DbSet<Ogrenci> Ogrenciler { get; set; }
    public DbSet<Ders> Dersler { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Ders>()
            .HasMany(d => d.Ogrenciler)
            .WithOne(o => o.Ders)
            .HasForeignKey(o => o.DersId);
    }
}