namespace OgrenciSistemi.Controllers;

using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OgrenciSistemi.Data;
using Microsoft.AspNetCore.JsonPatch;
using OgrenciSistemi.Models;

[ApiController]
[Route("api/[controller]")]
public class OgrenciController : ControllerBase
{
    private readonly OgrDbContext _context;

    public OgrenciController(OgrDbContext context)
    {
        _context = context;
    }


    [HttpGet]
    public async Task<ActionResult<IEnumerable<Ogrenci>>> GetOgrenciler()
    {
        var ogrenciler = await _context.Ogrenciler
            .Include(o => o.Ders)
            .OrderBy(o => o.AdSoyad)
            .ToListAsync();

        return Ok(ogrenciler);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Ogrenci>> GetOgrenci(int id)
    {
        var ogrenci = await _context.Ogrenciler.FindAsync(id);

        if (ogrenci == null)
            return NotFound();

        return ogrenci;
    }

    [HttpPost]
    public async Task<ActionResult<Ogrenci>> PostOgrenci(Ogrenci ogrenci)
    {
        if (ogrenci.DersId > 0)
        {
            var existingDers = await _context.Dersler.FindAsync(ogrenci.DersId);
            if (existingDers == null)
                return BadRequest("Specified Ders does not exist");

            ogrenci.Ders = null;
        }

        _context.Ogrenciler.Add(ogrenci);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetOgrenci), new { id = ogrenci.Id }, ogrenci);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> PutOgrenci(int id, Ogrenci ogrenci)
    {
        if (id != ogrenci.Id)
            return BadRequest();

        _context.Entry(ogrenci).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!_context.Ogrenciler.Any(e => e.Id == id))
                return NotFound();
            else
                throw;
        }

        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteOgrenci(int id)
    {
        var ogrenci = await _context.Ogrenciler.FindAsync(id);
        if (ogrenci == null)
            return NotFound();

        _context.Ogrenciler.Remove(ogrenci);
        await _context.SaveChangesAsync();

        return NoContent();
    }


    [HttpPatch("{id}")]
    public async Task<IActionResult> PatchOgrenci(int id, [FromBody] JsonPatchDocument<Ogrenci> patchDoc)
    {
        if (patchDoc == null)
            return BadRequest();

        var ogrenci = await _context.Ogrenciler.FindAsync(id);

        if (ogrenci == null)
            return NotFound();

        patchDoc.ApplyTo(ogrenci, ModelState);

        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!_context.Ogrenciler.Any(e => e.Id == id))
                return NotFound();
            else
                throw;
        }

        return NoContent();
    }
}
