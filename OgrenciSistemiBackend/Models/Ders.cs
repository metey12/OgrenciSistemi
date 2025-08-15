using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace OgrenciSistemi.Models;

public class Ders
{
    public int Id { get; set; }
    public string DersAdi { get; set; }

    [JsonIgnore]
    public ICollection<Ogrenci>? Ogrenciler { get; set; }

}