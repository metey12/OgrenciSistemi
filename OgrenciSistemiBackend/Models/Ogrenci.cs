using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace OgrenciSistemi.Models;

public class Ogrenci
{
    public int Id { get; set; }
    public string AdSoyad { get; set; }
    public string Cinsiyet { get; set; }
    public string Sinif { get; set; }
    public int DersId { get; set; }


    [JsonIgnore]
    public Ders? Ders { get; set; }
}