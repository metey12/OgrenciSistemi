import React, { useState, useRef, useEffect } from "react";

const CustomDropdown = ({
  dersler,
  selectedDersId,
  onSelect,
  onEdit,
  onDelete,
  onAdd,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedDers = dersler.find((d) => d.id === selectedDersId);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white text-left flex justify-between items-center"
      >
        <span>
          {selectedDers ? `📖 ${selectedDers.dersAdi}` : "Ders seçin"}
        </span>
        <span
          className={`transform transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </button>

      {isOpen && (
        <div className="relative z-10 w-full mt-1 bg-white border border-gray-300 rounded-xl shadow-lg max-h-60 overflow-y-auto">
          <div className="px-4 py-2 hover:bg-gray-50 border-b">
            <button
              onClick={() => {
                onAdd();
                setIsOpen(false);
              }}
              className="w-full text-left text-green-600 hover:text-green-800 font-semibold"
            >
              ➕ Yeni Ders Ekle
            </button>
          </div>

          {dersler.map((ders) => (
            <div
              key={ders.id}
              className="px-4 py-2 hover:bg-gray-50 flex items-center justify-between group"
            >
              <button
                onClick={() => {
                  onSelect(ders.id);
                  setIsOpen(false);
                }}
                className="flex-1 text-left hover:text-blue-600"
              >
                📖 {ders.dersAdi}
              </button>

              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(ders);
                    setIsOpen(false);
                  }}
                  className="text-blue-600 hover:text-blue-800 text-sm px-2 py-1 rounded"
                  title="Düzenle"
                >
                  ✏️
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(ders.id);
                    setIsOpen(false);
                  }}
                  className="text-red-600 hover:text-red-800 text-sm px-2 py-1 rounded"
                  title="Sil"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}

          {dersler.length === 0 && (
            <div className="px-4 py-3 text-gray-500 text-center">
              Henüz ders bulunmamaktadır
            </div>
          )}
        </div>
      )}
    </div>
  );
};
export default CustomDropdown;
