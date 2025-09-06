import React, { useEffect, useState } from 'react';
import { getAllRecords, saveRecord } from '../../services/idb';

const HealthRecordList: React.FC = () => {
  const [records, setRecords] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => { getAllRecords().then(setRecords); }, []);

  const add = async () => {
    if (!title) return;
    const rec = { id: Date.now(), title, note, createdAt: new Date().toISOString() };
    await saveRecord(rec);
    setRecords(await getAllRecords());
    setTitle(''); setNote('');
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Health Records</h2>
      <div className="mb-4">
        <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Title" className="border p-2 mr-2" />
        <input value={note} onChange={(e)=>setNote(e.target.value)} placeholder="Note" className="border p-2 mr-2" />
        <button onClick={add} className="px-3 py-1 bg-green-600 text-white rounded">Save</button>
      </div>
      <ul className="space-y-2">
        {records.map(r => (
          <li key={r.id} className="border rounded p-2">
            <div className="font-semibold">{r.title}</div>
            <div className="text-sm text-gray-600">{r.note}</div>
            <div className="text-xs text-gray-400">{new Date(r.createdAt).toLocaleString()}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HealthRecordList;