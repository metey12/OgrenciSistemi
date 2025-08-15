using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OgrenciSistemi.Data;
using OgrenciSistemi.Models;
namespace OgrenciSistemi.Controllers;


[ApiController]
[Route("api/[controller]")]
public class DersController : ControllerBase
{
    private readonly OgrDbContext _context;

    public DersController(OgrDbContext context)
    {
        _context = context;
    }

    // GET: api/ders
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Ders>>> GetDersler()
    {
        return await _context.Dersler.ToListAsync();
    }

    // GET: api/ders/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Ders>> GetDers(int id)
    {
        var ders = await _context.Dersler.FindAsync(id);
        if (ders == null)
            return NotFound();

        return ders;
    }

    // POST: api/dersler
    [HttpPost]
    public async Task<ActionResult<Ders>> PostDers([FromBody] Ders ders)
    {
        if (string.IsNullOrWhiteSpace(ders.DersAdi))
            return BadRequest("DersAdi zorunlu.");

        _context.Dersler.Add(ders);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetDers), new { id = ders.Id }, ders);
    }


    // DELETE: api/dersler/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteDers(int id)
    {
        var ders = await _context.Dersler.FindAsync(id);
        if (ders == null)
            return NotFound();

        _context.Dersler.Remove(ders);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<Ders>> PutDers(int id, [FromBody] Ders dto)
    {
        if (dto.Id != 0 && dto.Id != id)
            return BadRequest("URL'deki id ile gövdedeki id uyuşmuyor.");

        var ders = await _context.Dersler.FindAsync(id);
        if (ders == null) return NotFound();

        ders.DersAdi = dto.DersAdi;
        await _context.SaveChangesAsync();

        return Ok(ders);
    }
}

