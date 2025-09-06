import React, { useState } from 'react';
import { basicTriage } from '../../services/symptomEngine';

const AISymptomChecker: React.FC = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState<any | null>(null);

  const check = () => setResult(basicTriage(text));

  return (
    <div className="max-w-3xl mx-auto bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Symptom Checker</h2>
      <textarea value={text} onChange={(e) => setText(e.target.value)} className="w-full border p-2 mb-2" rows={4} placeholder="Describe symptoms..." />
      <button onClick={check} className="px-3 py-2 bg-blue-600 text-white rounded mb-4">Check</button>
      {result && (
        <div className="p-3 border rounded">
          <div className="font-semibold">Severity: {result.severity}</div>
          <div className="mt-2">Advice: {result.advice}</div>
        </div>
      )}
    </div>
  );
};

export default AISymptomChecker;