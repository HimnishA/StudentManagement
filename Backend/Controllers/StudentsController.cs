using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentAPI1812TRY.Data;
using StudentAPI1812TRY.Models;

namespace StudentAPI1812TRY.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class StudentsController : ControllerBase
    {
        private readonly StudentsDbContext _context;

        public StudentsController(StudentsDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> Get() =>
            Ok(await _context.Students.ToListAsync());

        [HttpPost]
        public async Task<IActionResult> Post(Student s)
        {
            _context.Students.Add(s);
            await _context.SaveChangesAsync();
            return Ok(s);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Put(int id, Student s)
        {
            s.Id = id;
            _context.Entry(s).State = EntityState.Modified;
            await _context.SaveChangesAsync();
            return Ok(s);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var s = await _context.Students.FindAsync(id);
            _context.Students.Remove(s);
            await _context.SaveChangesAsync();
            return Ok();
        }
    }
}
