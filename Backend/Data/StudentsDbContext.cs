using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using StudentAPI1812TRY.Models;

namespace StudentAPI1812TRY.Data
{
    public class StudentsDbContext : IdentityDbContext<ApplicationUser>
    {
        public StudentsDbContext(DbContextOptions<StudentsDbContext> options)
            : base(options)
        {
        }

        public DbSet<Student> Students { get; set; }
    }
}
