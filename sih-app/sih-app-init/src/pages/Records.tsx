import React, { useState } from 'react';

interface HealthRecord {
  id: number;
  date: string;
  doctor: string;
  type: string;
  summary: string;
}

const mockRecords: HealthRecord[] = [
  { id: 1, date: '2025-08-01', doctor: 'Dr. Alice Smith', type: 'Blood Test', summary: 'Normal blood sugar levels.' },
  { id: 2, date: '2025-07-20', doctor: 'Dr. John Doe', type: 'X-Ray', summary: 'Minor fracture in left arm.' },
  { id: 3, date: '2025-06-15', doctor: 'Dr. Mary Johnson', type: 'Consultation', summary: 'Prescribed medication for headache.' },
  { id: 4, date: '2025-05-10', doctor: 'Dr. Alice Smith', type: 'ECG', summary: 'Heart functioning normal.' },
];

const Records: React.FC = () => {
  const [records, setRecords] = useState<HealthRecord[]>(mockRecords);
  const [search, setSearch] = useState('');

  const filteredRecords = records.filter(
    (r) =>
      r.doctor.toLowerCase().includes(search.toLowerCase()) ||
      r.type.toLowerCase().includes(search.toLowerCase()) ||
      r.summary.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">My Health Records</h1>

      <input
        type="text"
        placeholder="Search by doctor, type, or summary..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 mb-6 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredRecords.map((record) => (
          <div key={record.id} className="p-6 bg-white rounded-2xl shadow-lg border border-gray-200">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-xl font-semibold">{record.type}</h2>
              <span className="text-sm text-gray-500">{record.date}</span>
            </div>
            <p className="text-gray-700 mb-2">{record.summary}</p>
            <p className="text-gray-500 text-sm">Doctor: {record.doctor}</p>
          </div>
        ))}

        {filteredRecords.length === 0 && (
          <p className="col-span-full text-gray-500 text-center mt-8">
            No records found. Try adjusting your search.
          </p>
        )}
      </div>
    </div>
  );
};

export default Records;
