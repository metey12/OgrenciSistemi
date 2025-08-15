import React, { useEffect, useState, useRef } from "react";
import api from "../api";
import CustomDropdown from "./CustomDropdown";
import alertify from "alertifyjs";
import "alertifyjs/build/css/alertify.min.css";
import "alertifyjs/build/css/themes/default.min.css";

export default function OgrenciForm({ selected, onSave }) {
  const [form, setForm] = useState({
    adSoyad: "",
    cinsiyet: "",
    sinif: "",
    dersId: 0,
  });

  const [dersler, setDersler] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalDers, setModalDers] = useState({ id: 0, dersAdi: "" });

  useEffect(() => {
    fetchDersler();
  }, []);

  useEffect(() => {
    if (selected) setForm(selected);
  }, [selected]);

  const fetchDersler = async () => {
    const res = await api.get("/ders");
    setDersler(res.data);
  };

  const isimler = [
    { name: "Ali", gender: "Erkek" },
    { name: "Mehmet", gender: "Erkek" },
    { name: "Ahmet", gender: "Erkek" },
    { name: "Emre", gender: "Erkek" },
    { name: "Can", gender: "Erkek" },
    { name: "Burak", gender: "Erkek" },
    { name: "Murat", gender: "Erkek" },
    { name: "Kerem", gender: "Erkek" },
    { name: "Hüseyin", gender: "Erkek" },
    { name: "Ömer", gender: "Erkek" },
    { name: "Barış", gender: "Erkek" },
    { name: "Kaan", gender: "Erkek" },
    { name: "Volkan", gender: "Erkek" },
    { name: "Tuna", gender: "Erkek" },
    { name: "Onur", gender: "Erkek" },
    { name: "Furkan", gender: "Erkek" },
    { name: "Alper", gender: "Erkek" },
    { name: "Efe", gender: "Erkek" },
    { name: "Oğuz", gender: "Erkek" },
    { name: "Levent", gender: "Erkek" },
    { name: "Yasin", gender: "Erkek" },
    { name: "Cem", gender: "Erkek" },
    { name: "Emir", gender: "Erkek" },
    { name: "Tolga", gender: "Erkek" },
    { name: "Suat", gender: "Erkek" },
    { name: "Veli", gender: "Erkek" },
    { name: "Rıza", gender: "Erkek" },
    { name: "Alihan", gender: "Erkek" },
    { name: "Berk", gender: "Erkek" },
    { name: "Serkan", gender: "Erkek" },
    { name: "Deniz", gender: "Erkek" },
    { name: "Ayşe", gender: "Kadın" },
    { name: "Elif", gender: "Kadın" },
    { name: "Zeynep", gender: "Kadın" },
    { name: "Merve", gender: "Kadın" },
    { name: "Fatma", gender: "Kadın" },
    { name: "Hatice", gender: "Kadın" },
    { name: "Derya", gender: "Kadın" },
    { name: "Selin", gender: "Kadın" },
    { name: "Ece", gender: "Kadın" },
    { name: "Seda", gender: "Kadın" },
    { name: "Cansu", gender: "Kadın" },
    { name: "İlayda", gender: "Kadın" },
    { name: "Esra", gender: "Kadın" },
    { name: "Nazlı", gender: "Kadın" },
    { name: "Sinem", gender: "Kadın" },
    { name: "Selma", gender: "Kadın" },
    { name: "Gizem", gender: "Kadın" },
    { name: "Dilan", gender: "Kadın" },
    { name: "Betül", gender: "Kadın" },
    { name: "Hande", gender: "Kadın" },
    { name: "Cemre", gender: "Kadın" },
    { name: "Yasemin", gender: "Kadın" },
    { name: "Figen", gender: "Kadın" },
    { name: "Büşra", gender: "Kadın" },
    { name: "Selda", gender: "Kadın" },
    { name: "Nil", gender: "Kadın" },
    { name: "Eylül", gender: "Kadın" },
    { name: "Melis", gender: "Kadın" },
    { name: "İlknur", gender: "Kadın" },
    { name: "İdil", gender: "Kadın" },
    { name: "Ahu", gender: "Kadın" },
    { name: "Selinay", gender: "Kadın" },
  ];

  const soyisimler = [
    "Yılmaz",
    "Demir",
    "Kaya",
    "Çelik",
    "Şahin",
    "Arslan",
    "Koç",
    "Polat",
    "Aksoy",
    "Yıldırım",
    "Öztürk",
    "Çetin",
    "Aydın",
    "Güneş",
    "Özkan",
    "Korkmaz",
    "Taş",
    "Kılıç",
    "Bayram",
    "Bulut",
    "Toprak",
    "Uçar",
    "Kaplan",
    "Sarı",
    "Erdoğan",
    "Yalçın",
    "Karaca",
    "Aktaş",
    "Işık",
    "Güzel",
    "Sever",
    "Eren",
    "Demirtaş",
    "Gök",
    "Kara",
    "Alkan",
    "Turan",
    "Acar",
    "Koçak",
    "Özdemir",
    "Kılıçoğlu",
    "Polatoğlu",
    "Çavuş",
    "Yücel",
    "Duman",
    "Özer",
    "Karagöz",
    "Kayaalp",
    "Akın",
    "Karaoğlu",
    "Sönmez",
    "Bayraktar",
    "Güven",
    "Çınar",
    "Karaduman",
    "Ertaş",
    "Özbay",
    "Taşçı",
    "Türkmen",
    "Yüce",
    "Koçer",
    "Deli",
    "Akpınar",
    "Yalaz",
    "Güngör",
    "Taşkın",
    "Kayaer",
    "Çiftçi",
    "Kurt",
    "Erdem",
  ];

  const classes = [
    "6-A",
    "6-B",
    "6-C",
    "6-D",
    "6-E",
    "7-A",
    "7-B",
    "7-C",
    "7-D",
    "7-E",
    "8-A",
    "8-B",
    "8-C",
    "8-D",
    "8-E",
    "9-A",
    "9-B",
    "9-C",
    "9-D",
    "9-E",
    "10-A",
    "10-B",
    "10-C",
    "10-D",
    "10-E",
    "11-A",
    "11-B",
    "11-C",
    "11-D",
    "11-E",
    "12-A",
    "12-B",
    "12-C",
    "12-D",
    "12-E",
    "13-A",
    "13-B",
    "13-C",
    "13-D",
    "13-E", 
  ];

  const fillRandom = () => {
    const randomPerson = isimler[Math.floor(Math.random() * isimler.length)];
    const randomSurname =
      soyisimler[Math.floor(Math.random() * soyisimler.length)];
    const randomClass = classes[Math.floor(Math.random() * classes.length)];
    const randomDersId = dersler.length
      ? dersler[Math.floor(Math.random() * dersler.length)].id
      : 0;

    setForm({
      adSoyad: `${randomPerson.name} ${randomSurname}`,
      cinsiyet: randomPerson.gender,
      sinif: randomClass,
      dersId: randomDersId,
    });
  };

  const handleSubmit = async () => {
    if (!form.adSoyad.trim()) {
      alertify.error("Lütfen ad soyad girin!");
      return;
    }
    if (!form.cinsiyet) {
      alertify.error("Lütfen cinsiyet seçin!");
      return;
    }
    if (!form.sinif.trim()) {
      alertify.error("Lütfen sınıf girin!");
      return;
    }
    if (!form.dersId || form.dersId === 0) {
      alertify.error("Lütfen ders seçin!");
      return;
    }

    const selectedDers = dersler.find((d) => d.id === form.dersId);
    const submitData = { ...form, ders: selectedDers || { id: form.dersId } };

    try {
      if (form.id) {
        await api.put(`/ogrenci/${form.id}`, submitData);
        alertify.success("Öğrenci başarıyla güncellendi!");
      } else {
        await api.post("/ogrenci", submitData);
        alertify.success("Öğrenci başarıyla eklendi!");
      }

      setForm({ adSoyad: "", cinsiyet: "", sinif: "", dersId: 0 });

      if (onSave) {
        onSave();
      }
    } catch (error) {
      console.error("Hata:", error.response?.data);
      alertify.error(
        "Bir hata oluştu: " + (error.response?.data?.title || error.message)
      );
    }
  };

  const openModal = (ders = { id: 0, dersAdi: "" }) => {
    setModalDers(ders);
    setModalOpen(true);
  };

  const saveDers = async () => {
    if (!modalDers.dersAdi || !modalDers.dersAdi.trim()) {
      alertify.error("Ders adı boş olamaz!");
      return;
    }

    const payload = { DersAdi: modalDers.dersAdi.trim() };

    try {
      if (modalDers.id) {
        await api.put(`/ders/${modalDers.id}`, payload);
        alertify.success("Ders başarıyla güncellendi!");
      } else {
        await api.post("/ders", payload);
        alertify.success("Ders başarıyla eklendi!");
      }

      setModalOpen(false);
      setModalDers({ id: 0, dersAdi: "" });

      await fetchDersler();

      if (onSave) {
        onSave();
      }
    } catch (err) {
      console.error(err.response?.data || err.message);
      alertify.error(
        "Ders kaydedilirken hata oluştu: " +
          JSON.stringify(err.response?.data?.errors || err.message)
      );
    }
  };

  const deleteDers = async (id) => {
    if (!window.confirm("Dersi silmek istediğinize emin misiniz?")) return;
    try {
      await api.delete(`/ders/${id}`);
      if (form.dersId === id) setForm({ ...form, dersId: 0 });
      fetchDersler();
      alertify.success("Ders başarıyla silindi!");

      if (onSave) {
        onSave();
      }
    } catch (err) {
      alertify.error(
        "Ders silinirken hata oluştu. Derse kayıtlı öğrenci olabilir."
      );
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 backdrop-blur-sm border border-gray-100 mb-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-3 rounded-xl shadow-lg">
          <span className="text-2xl">👨‍🎓</span>
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
          {selected ? "Öğrenci Düzenle" : "Öğrenci Ekle"}
        </h2>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <span className="text-lg">👤</span> Ad Soyad
            </label>
            <input
              type="text"
              placeholder="Öğrencinin adını ve soyadını girin"
              value={form.adSoyad}
              onChange={(e) => setForm({ ...form, adSoyad: e.target.value })}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <span className="text-lg">⚥</span> Cinsiyet
            </label>
            <select
              value={form.cinsiyet}
              onChange={(e) => setForm({ ...form, cinsiyet: e.target.value })}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white"
            >
              <option value="">Cinsiyet seçin</option>
              <option value="Erkek">👨 Erkek</option>
              <option value="Kadın">👱‍♀️ Kadın</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <span className="text-lg">🎓</span> Sınıf
            </label>
            <input
              type="text"
              placeholder="Örn: 10-A, 11-B"
              value={form.sinif}
              onChange={(e) => {
                let value = e.target.value.toUpperCase().replace(/\s+/g, "");
                const match = value.match(/^(\d{1,2})([A-Z])$/);
                if (match) value = `${match[1]}-${match[2]}`;
                setForm({ ...form, sinif: value });
              }}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <span className="text-lg">📚</span> Ders
            </label>
            <div className="flex flex-col gap-2">
              <div className="space-y-2">
                <CustomDropdown
                  dersler={dersler}
                  selectedDersId={form.dersId}
                  onSelect={(dersId) => setForm({ ...form, dersId })}
                  onEdit={(ders) => openModal(ders)}
                  onDelete={(dersId) => deleteDers(dersId)}
                  onAdd={() => openModal()}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-4 pt-4">
          <button
            onClick={handleSubmit}
            className="bg-gradient-to-r from-blue-600 to-blue-600 hover:from-blue-700 hover:to-green-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center gap-3"
          >
            <span className="text-xl">💾</span>
            {selected ? "Güncelle" : "Kaydet"}
          </button>

          <button
            onClick={fillRandom}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-6 py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center gap-2"
          >
            <span className="text-xl">🎲</span> Rastgele Doldur
          </button>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-80">
            <h2 className="text-xl font-bold mb-4">
              {modalDers.id ? "Ders Düzenle" : "Ders Ekle"}
            </h2>
            <input
              type="text"
              placeholder="Ders adı"
              value={modalDers.dersAdi}
              onChange={(e) =>
                setModalDers({ ...modalDers, dersAdi: e.target.value })
              }
              className="w-full border border-gray-300 rounded-xl px-4 py-2 mb-4"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300"
              >
                İptal
              </button>
              <button
                onClick={saveDers}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
              >
                Kaydet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
