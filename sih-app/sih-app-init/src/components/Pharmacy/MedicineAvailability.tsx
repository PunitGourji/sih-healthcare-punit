import React, { useState, useEffect } from 'react';
import { searchMedicineMock, Medicine } from '../../services/pharmacy';

const MedicineAvailability: React.FC = () => {
  const [q, setQ] = useState('paracetamol');
  const [list, setList] = useState<Medicine[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMed, setSelectedMed] = useState<Medicine | null>(null);

  useEffect(() => { search(); }, []);

  const search = async () => {
    setLoading(true); setError(null);
    try { const res = await searchMedicineMock(q); setList(res); } 
    catch (e: any) { setError(e.message || 'Failed'); }
    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 rounded-xl shadow-xl">
      <h2 className="text-4xl font-extrabold mb-6 text-center text-blue-700">Pharmacy</h2>

      <div className="flex flex-wrap gap-3 mb-6 justify-center">
        <input
          value={q}
          onChange={(e)=>setQ(e.target.value)}
          placeholder="Search medicine..."
          className="border rounded-lg p-3 w-full sm:w-2/3 md:w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={search}
          className="bg-blue-600 hover:bg-blue-700 transition text-white font-semibold px-6 py-3 rounded-lg shadow-md"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-center text-gray-500">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map(med => (
          <div 
            key={med.id} 
            className="bg-white p-4 rounded-xl shadow-lg hover:shadow-2xl transition cursor-pointer"
            onClick={()=>setSelectedMed(med)}
          >
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-bold text-blue-700">{med.name}</h3>
              <div className={`px-2 py-1 rounded-full text-sm font-semibold ${med.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {med.available ? 'Available' : 'Not Available'}
              </div>
            </div>
            {med.doctor && <p className="text-gray-600 mt-2">Prescribed by: <span className="font-medium">{med.doctor}</span></p>}
            {med.nearestStore && <p className="text-gray-600 mt-1">Nearest store: <span className="font-medium">{med.nearestStore}</span></p>}
            {med.price !== undefined && <p className="text-gray-600 mt-1">Price: <span className="font-medium">${med.price.toFixed(2)}</span></p>}
          </div>
        ))}
      </div>

      {selectedMed && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-xl max-w-md w-full relative">
            <button className="absolute top-3 right-3 text-xl font-bold" onClick={()=>setSelectedMed(null)}>×</button>
            <h2 className="text-2xl font-bold text-blue-700 mb-4">{selectedMed.name}</h2>
            <p>Doctor: {selectedMed.doctor || 'N/A'}</p>
            <p>Nearest Store: {selectedMed.nearestStore || 'N/A'}</p>
            <p>Price: ${selectedMed.price?.toFixed(2) || 'N/A'}</p>
            <p className={`mt-2 font-semibold ${selectedMed.available ? 'text-green-600' : 'text-red-600'}`}>
              {selectedMed.available ? 'Available' : 'Not Available'}
            </p>
            <button onClick={()=>setSelectedMed(null)} className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg">Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicineAvailability;
