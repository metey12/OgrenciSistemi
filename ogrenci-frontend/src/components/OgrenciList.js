import React, { useEffect, useState } from "react";
import api from "../api";
import alertify from "alertifyjs";
import "alertifyjs/build/css/alertify.min.css";
import "alertifyjs/build/css/themes/default.min.css";

export default function OgrenciList({ onEdit, refreshTrigger }) {
  const [selectedOgrenciler, setSelectedOgrenciler] = useState([]);

  const [ogrenciler, setOgrenciler] = useState([]);
  const [dersler, setDersler] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSinif, setSelectedSinif] = useState([]);
  const [selectedDers, setSelectedDers] = useState([]);

  const [showSinifDropdown, setShowSinifDropdown] = useState(false);
  const [showDersDropdown, setShowDersDropdown] = useState(false);

  const loadData = async () => {
    try {
      const [ogrenciRes, dersRes] = await Promise.all([
        api.get("/ogrenci"),
        api.get("/ders"),
      ]);
      setOgrenciler(ogrenciRes.data);
      setDersler(dersRes.data);
    } catch (error) {
      console.error("Veri yüklenirken hata:", error);
      alertify.error("Veriler yüklenirken hata oluştu!");
    }
  };
  const handleTopluSil = async () => {
    if (selectedOgrenciler.length === 0)
      return alertify.warning("Öğrenci seçiniz!");
    if (!window.confirm("Seçili öğrencileri silmek istediğinize emin misiniz?"))
      return;

    try {
      await Promise.all(
        selectedOgrenciler.map((id) => api.delete(`/ogrenci/${id}`))
      );
      setOgrenciler(
        ogrenciler.filter((o) => !selectedOgrenciler.includes(o.id))
      );
      setSelectedOgrenciler([]);
      alertify.success("Seçili öğrenciler silindi!");
    } catch (err) {
      alertify.error("Toplu silme hatası!");
    }
  };
  const handleExportTxt = () => {
    if (ogrenciler.length === 0)
      return alertify.warning("İndirilecek öğrenci yok!");

    const exportData = filteredOgrenciler
      .map(
        (o) =>
          `${o.adSoyad} | ${o.cinsiyet} | ${o.sinif} | ${getDersAdi(o.dersId)}`
      )
      .join("\n");

    const blob = new Blob([exportData], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ogrenciler.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (refreshTrigger > 0) {
      loadData();
    }
  }, [refreshTrigger]);

  const getDersAdi = (dersId) => {
    const ders = dersler.find((d) => d.id === dersId);
    return ders?.dersAdi || "Ders bulunamadı";
  };

  const handleDelete = async (id) => {
    if (window.confirm("Silmek istediğine emin misin?")) {
      try {
        await api.delete(`/ogrenci/${id}`);
        setOgrenciler(ogrenciler.filter((o) => o.id !== id));
        alertify.error("Öğrenci başarıyla silindi!");
      } catch (error) {
        console.error("Silme hatası:", error);
        alertify.error("Silme işlemi başarısız!");
      }
    }
  };

  const toggleSinif = (sinif) => {
    setSelectedSinif((prev) =>
      prev.includes(sinif) ? prev.filter((s) => s !== sinif) : [...prev, sinif]
    );
  };

  const toggleDers = (dersId) => {
    setSelectedDers((prev) =>
      prev.includes(dersId)
        ? prev.filter((d) => d !== dersId)
        : [...prev, dersId]
    );
  };

  const filteredOgrenciler = ogrenciler
    .filter((o) => o.adSoyad.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((o) =>
      selectedSinif.length > 0 ? selectedSinif.includes(o.sinif) : true
    )
    .filter((o) =>
      selectedDers.length > 0 ? selectedDers.includes(o.dersId) : true
    );

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 backdrop-blur-sm border border-gray-100">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-3 rounded-xl shadow-lg">
          <span className="text-2xl">📋</span>
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
          Öğrenci Listesi
        </h2>
        <div className="ml-auto">
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
            Toplam: {filteredOgrenciler.length} öğrenci
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mb-4">
        <input
          type="text"
          placeholder="Ad Soyad ile ara..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border rounded p-2 flex-1 min-w-[200px]"
        />
        <button
          onClick={() => {
            setSearchTerm("");
            setSelectedSinif([]);
            setSelectedDers([]);
          }}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-4 py-2 rounded shadow transition"
        >
          🔄 Filtreleri Sıfırla
        </button>
        <button
          onClick={loadData}
          className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded shadow transition"
          title="Listeyi yenile"
        >
          ↻ Yenile
        </button>
        <button
          onClick={handleTopluSil}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded shadow transition"
        >
          🗑️ Seçili Sil
        </button>

        <button
          onClick={handleExportTxt}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded shadow transition"
        >
          📄 TXT Olarak İndir
        </button>
      </div>

      <div className="relative inline-block mr-4 mb-4">
        <button
          onClick={() => setShowSinifDropdown((prev) => !prev)}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg shadow"
        >
          🎓 Sınıf Seç ({selectedSinif.length})
        </button>
        {showSinifDropdown && (
          <div className="absolute z-10 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg p-2 max-h-60 overflow-y-auto">
            {[...new Set(ogrenciler.map((o) => o.sinif))].sort().map((s) => (
              <label
                key={s}
                className="flex items-center gap-2 p-1 hover:bg-gray-100 rounded cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedSinif.includes(s)}
                  onChange={() => toggleSinif(s)}
                />
                {s}
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="relative inline-block mb-4">
        <button
          onClick={() => setShowDersDropdown((prev) => !prev)}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg shadow"
        >
          📚 Ders Seç ({selectedDers.length})
        </button>
        {showDersDropdown && (
          <div className="absolute z-10 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg p-2 max-h-60 overflow-y-auto">
            {dersler.map((d) => (
              <label
                key={d.id}
                className="flex items-center gap-2 p-1 hover:bg-gray-100 rounded cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedDers.includes(d.id)}
                  onChange={() => toggleDers(d.id)}
                />
                {d.dersAdi}
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 shadow-lg mt-4">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
              <th className="px-6 py-4 text-left font-semibold text-sm uppercase tracking-wider">
                <div className="flex items-center justify-center">
                  <input
                    id="selectAll"
                    type="checkbox"
                    className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 transition duration-200"
                    checked={
                      selectedOgrenciler.length === filteredOgrenciler.length &&
                      filteredOgrenciler.length > 0
                    }
                    onChange={(e) => {
                      if (e.target.checked)
                        setSelectedOgrenciler(
                          filteredOgrenciler.map((o) => o.id)
                        );
                      else setSelectedOgrenciler([]);
                    }}
                  />
                  <label htmlFor="selectAll" className="sr-only">
                    Tüm öğrencileri seç
                  </label>
                </div>
              </th>

              <th className="px-6 py-4 text-left font-semibold text-sm uppercase tracking-wider">
                Ad Soyad
              </th>
              <th className="px-6 py-4 text-left font-semibold text-sm uppercase tracking-wider">
                Cinsiyet
              </th>
              <th className="px-6 py-4 text-left font-semibold text-sm uppercase tracking-wider">
                Sınıf
              </th>
              <th className="px-6 py-4 text-left font-semibold text-sm uppercase tracking-wider">
                Ders
              </th>
              <th className="px-6 py-4 text-center font-semibold text-sm uppercase tracking-wider">
                İşlemler
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredOgrenciler.map((o, index) => (
              <tr
                key={o.id}
                className={`${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                } hover:bg-blue-50 transition-all duration-200`}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center justify-center">
                    <input
                      id={`select-${o.id}`}
                      type="checkbox"
                      className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 transition duration-200"
                      checked={selectedOgrenciler.includes(o.id)}
                      onChange={() => {
                        if (selectedOgrenciler.includes(o.id)) {
                          setSelectedOgrenciler(
                            selectedOgrenciler.filter((id) => id !== o.id)
                          );
                        } else {
                          setSelectedOgrenciler([...selectedOgrenciler, o.id]);
                        }
                      }}
                    />
                    <label htmlFor={`select-${o.id}`} className="sr-only">
                      {o.adSoyad} öğrencisini seç
                    </label>
                  </div>
                </td>

                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-10 flex-shrink-0">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-r from-indigo-400 to-purple-500 flex items-center justify-center text-white font-semibold">
                        {o.adSoyad.charAt(0)}
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {o.adSoyad}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      o.cinsiyet === "Erkek"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-pink-100 text-pink-800"
                    }`}
                  >
                    {o.cinsiyet === "Erkek" ? "👨" : "👱‍♀️"} {o.cinsiyet}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    onClick={() => toggleSinif(o.sinif)}
                    className="cursor-pointer inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 hover:bg-green-200 transition"
                    title={`Bu sınıfa göre filtrele: ${o.sinif}`}
                  >
                    🎓 {o.sinif}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    onClick={() => toggleDers(o.dersId)}
                    className="cursor-pointer inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 hover:bg-yellow-200 transition"
                    title={`Bu derse göre filtrele: ${getDersAdi(o.dersId)}`}
                  >
                    📚 {getDersAdi(o.dersId)}
                  </span>
                </td>

                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="flex justify-center space-x-3">
                    <button
                      onClick={() => {
                        onEdit(o);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="bg-gradient-to-r from-emerald-400 to-cyan-500 hover:from-emerald-500 hover:to-cyan-600 text-white p-2 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                      title="Düzenle"
                    >
                      <span className="text-lg">✏️</span>
                    </button>
                    <button
                      onClick={() => handleDelete(o.id)}
                      className="bg-gradient-to-r from-red-400 to-pink-500 hover:from-red-500 hover:to-pink-600 text-white p-2 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                      title="Sil"
                    >
                      <span className="text-lg">🗑️</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredOgrenciler.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📚</div>
          <p className="text-gray-500 text-lg">
            {ogrenciler.length === 0
              ? "Henüz öğrenci kaydı bulunmuyor."
              : "Filtreye uygun öğrenci bulunamadı."}
          </p>
        </div>
      )}
    </div>
  );
}
