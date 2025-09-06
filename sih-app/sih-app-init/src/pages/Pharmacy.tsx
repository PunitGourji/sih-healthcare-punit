// src/components/Pharmacy/PharmacyPage.tsx
import React, { useState, useEffect } from 'react';
import { searchMedicineMock, Medicine } from '../services/pharmacy';

interface Pharmacy {
  id: string;
  name: string;
  address: string;
  medicines: Medicine[];
}

// Mock pharmacy shops with medicines
const pharmacies: Pharmacy[] = [
  {
    id: '1',
    name: 'HealthPlus Pharmacy',
    address: '123 Main St',
    medicines: [
      { id: 'm1', name: 'Paracetamol', price: 1.5, available: true,pharmacy: 'HealthPlus'  },
      { id: 'm2', name: 'Ibuprofen', price: 2, available: true,pharmacy: 'HealthPlus'  },
      { id: 'm3', name: 'Amoxicillin', price: 5, available: false,pharmacy: 'HealthPlus'  },
    ],
  },
  {
    id: '2',
    name: 'CareWell Pharmacy',
    address: '456 Elm St',
    medicines: [
      { id: 'm4', name: 'Aspirin', price: 1, available: true ,pharmacy: 'HealthPlus' },
      { id: 'm5', name: 'Cough Syrup', price: 3, available: true ,pharmacy: 'HealthPlus' },
      { id: 'm6', name: 'Vitamin D', price: 4, available: false ,pharmacy: 'HealthPlus' },
    ],
  },
];

const PharmacyPage: React.FC = () => {
  const [q, setQ] = useState('paracetamol');
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState<Medicine[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [selectedPharmacy, setSelectedPharmacy] = useState<Pharmacy | null>(null);

  useEffect(() => {
    search();
  }, []);

  const search = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await searchMedicineMock(q);
      setList(res);
    } catch (e: any) {
      setError(e.message || 'Failed');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-6xl mx-auto bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Pharmacy Availability</h2>

      {/* Search Bar */}
      <div className="flex gap-3 mb-6">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search medicine..."
          className="border p-3 flex-1 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={search}
          className="px-5 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
        >
          Search
        </button>
      </div>

      {/* Pharmacy List */}
      <h3 className="text-xl font-semibold mb-4">Pharmacy Shops</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {pharmacies.map((pharmacy) => (
          <div
            key={pharmacy.id}
            className="p-4 border rounded-lg shadow-sm hover:shadow-md cursor-pointer transition"
            onClick={() => setSelectedPharmacy(pharmacy)}
          >
            <h4 className="font-bold text-lg">{pharmacy.name}</h4>
            <p className="text-gray-600 text-sm">{pharmacy.address}</p>
            <p className="text-gray-700 mt-2">Medicines: {pharmacy.medicines.length}</p>
          </div>
        ))}
      </div>

      {/* Search Results */}
      {loading && <p className="text-center text-gray-500">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {list.length > 0 && (
        <ul className="space-y-4">
          {list.map((med) => (
            <li
              key={med.id}
              className="border rounded-lg p-4 flex justify-between items-center shadow-sm hover:shadow-md transition"
            >
              <div>
                <div className="text-lg font-semibold">{med.name}</div>
                {med.price !== undefined && (
                  <p className="text-gray-600 text-sm">Price: ${med.price.toFixed(2)}</p>
                )}
              </div>
              <div
                className={`px-3 py-1 rounded-full font-semibold ${
                  med.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}
              >
                {med.available ? 'Available' : 'Not Available'}
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Selected Pharmacy Modal */}
      {selectedPharmacy && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl p-6 relative">
            <button
              className="absolute top-3 right-3 text-xl font-bold text-gray-700 hover:text-red-500"
              onClick={() => setSelectedPharmacy(null)}
            >
              ×
            </button>
            <h2 className="text-3xl font-bold text-blue-700 mb-4">{selectedPharmacy.name}</h2>
            <p className="text-gray-600 mb-6">{selectedPharmacy.address}</p>

            <h3 className="text-2xl font-semibold mb-3">Available Medicines</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
              {selectedPharmacy.medicines.slice(0, 15).map((med) => (
                <div
                  key={med.id}
                  className="bg-gray-50 p-3 rounded-lg shadow-sm flex justify-between items-center"
                >
                  <div>
                    <p className="font-medium text-lg">{med.name}</p>
                    {med.price !== undefined && (
                      <p className="text-gray-600 text-sm">Price: ${med.price.toFixed(2)}</p>
                    )}
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-sm font-semibold ${
                      med.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {med.available ? 'Available' : 'Not Available'}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setSelectedPharmacy(null)}
              className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PharmacyPage;
