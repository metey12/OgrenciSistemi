import React, { useState } from "react";
import OgrenciList from "./components/OgrenciList";
import OgrenciForm from "./components/OgrenciForm";

function App() {
  const [selected, setSelected] = useState(null);
  const [refreshList, setRefreshList] = useState(0); 

  const handleFormSave = () => {
    setSelected(null); 
    setRefreshList(prev => prev + 1); 
  };

  const handleEdit = (ogr) => {
    setSelected(ogr);
  };

  return ( 
    
    <div className="min-h-screen bg-gray-100">

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          
          <h1 
            style={{fontSize:"50px"}} 
            className="font-bold"
          >
            <a href="#">🎓 <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent mb-4">Öğrenci Yönetim Sistemi</span></a>
          </h1>
          <p className="text-gray-600 text-lg">Öğrenci Kayıt Sistemi</p>
        </div>

        <div className="max-w-6xl mx-auto">
          <OgrenciForm
            selected={selected}
            onSave={handleFormSave} 
          />
          <OgrenciList 
            onEdit={handleEdit}
            refreshTrigger={refreshList} 
          />
        </div>
      </div>
    </div>
  );
}

export default App;