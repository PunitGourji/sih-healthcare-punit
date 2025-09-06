// src/components/SymptomChatbot/SymptomChatbot.tsx
import React, { useState } from 'react';

interface Message {
  type: 'user' | 'bot';
  text: string;
}

interface Analysis {
  severity: 'high' | 'medium' | 'low' | 'unknown';
  possibleConditions: string[];
  suggestedMedications: string[];
  suggestedTests: string[];
  recommendedDoctors: string[];
}

// Expanded symptom database
const symptomDB: { [key: string]: Analysis } = {
  fever: {
    severity: 'medium',
    possibleConditions: ['Flu', 'Viral Infection', 'COVID-19'],
    suggestedMedications: ['Paracetamol', 'Ibuprofen'],
    suggestedTests: ['Blood test', 'COVID test'],
    recommendedDoctors: ['General Physician']
  },
  'chest pain': {
    severity: 'high',
    possibleConditions: ['Heart Attack', 'Angina', 'Gastroesophageal Reflux'],
    suggestedMedications: ['Nitroglycerin if prescribed', 'Pain relievers'],
    suggestedTests: ['ECG', 'Blood Pressure check', 'Troponin test'],
    recommendedDoctors: ['Cardiologist']
  },
  cough: {
    severity: 'low',
    possibleConditions: ['Cold', 'Allergy', 'Bronchitis'],
    suggestedMedications: ['Cough syrup', 'Antihistamines'],
    suggestedTests: ['Chest X-ray', 'Allergy test'],
    recommendedDoctors: ['General Physician']
  },
  headache: {
    severity: 'medium',
    possibleConditions: ['Migraine', 'Tension headache', 'Dehydration'],
    suggestedMedications: ['Painkillers', 'Ibuprofen'],
    suggestedTests: ['MRI if severe', 'Eye check'],
    recommendedDoctors: ['Neurologist', 'General Physician']
  },
  vomiting: {
    severity: 'medium',
    possibleConditions: ['Food Poisoning', 'Gastritis', 'Stomach Flu'],
    suggestedMedications: ['Oral rehydration', 'Anti-nausea medication'],
    suggestedTests: ['Blood test', 'Ultrasound if persistent'],
    recommendedDoctors: ['Gastroenterologist', 'General Physician']
  },
  diarrhea: {
    severity: 'medium',
    possibleConditions: ['Food Poisoning', 'Viral Gastroenteritis'],
    suggestedMedications: ['Oral rehydration', 'Probiotics'],
    suggestedTests: ['Stool test'],
    recommendedDoctors: ['Gastroenterologist', 'General Physician']
  },
  fatigue: {
    severity: 'low',
    possibleConditions: ['Anemia', 'Hypothyroidism', 'Lack of Sleep'],
    suggestedMedications: ['Iron supplements if needed'],
    suggestedTests: ['Blood test', 'Thyroid function test'],
    recommendedDoctors: ['General Physician', 'Endocrinologist']
  },
  rash: {
    severity: 'medium',
    possibleConditions: ['Allergy', 'Skin infection', 'Eczema'],
    suggestedMedications: ['Antihistamines', 'Topical creams'],
    suggestedTests: ['Skin test', 'Blood test'],
    recommendedDoctors: ['Dermatologist']
  },
  'shortness of breath': {
    severity: 'high',
    possibleConditions: ['Asthma', 'Heart disease', 'COVID-19'],
    suggestedMedications: ['Inhaler if prescribed', 'Oxygen if needed'],
    suggestedTests: ['ECG', 'Spirometry', 'Chest X-ray'],
    recommendedDoctors: ['Pulmonologist', 'Cardiologist']
  }
};

// Analyze symptoms
function analyzeSymptoms(text: string): Analysis {
  const t = text.toLowerCase();
  let combined: Analysis = {
    severity: 'low',
    possibleConditions: [],
    suggestedMedications: [],
    suggestedTests: [],
    recommendedDoctors: []
  };

  Object.keys(symptomDB).forEach(symptom => {
    if (t.includes(symptom)) {
      const db = symptomDB[symptom];
      combined.severity = db.severity === 'high' ? 'high' : combined.severity;
      combined.possibleConditions.push(...db.possibleConditions);
      combined.suggestedMedications.push(...db.suggestedMedications);
      combined.suggestedTests.push(...db.suggestedTests);
      combined.recommendedDoctors.push(...db.recommendedDoctors);
    }
  });

  // Remove duplicates
  combined.possibleConditions = Array.from(new Set(combined.possibleConditions));
  combined.suggestedMedications = Array.from(new Set(combined.suggestedMedications));
  combined.suggestedTests = Array.from(new Set(combined.suggestedTests));
  combined.recommendedDoctors = Array.from(new Set(combined.recommendedDoctors));

  if (!combined.possibleConditions.length) {
    combined.severity = 'unknown';
  }

  return combined;
}

const SymptomChatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { type: 'bot', text: 'Hello! Describe your symptoms and I will help you analyze them.' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = { type: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);

    const analysis = analyzeSymptoms(input);
    const botMsg: Message = {
      type: 'bot',
      text:
        `Severity: ${analysis.severity.toUpperCase()}\n` +
        (analysis.possibleConditions.length ? `Possible Conditions: ${analysis.possibleConditions.join(', ')}\n` : '') +
        (analysis.suggestedMedications.length ? `Suggested Medications: ${analysis.suggestedMedications.join(', ')}\n` : '') +
        (analysis.suggestedTests.length ? `Suggested Tests: ${analysis.suggestedTests.join(', ')}\n` : '') +
        (analysis.recommendedDoctors.length ? `Recommended Doctors: ${analysis.recommendedDoctors.join(', ')}` : '')
    };

    setMessages(prev => [...prev, botMsg]);
    setInput('');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded shadow flex flex-col h-[740px]">
      <h2 className="text-3xl font-bold mb-4">Symptom Checker Chatbot</h2>
      <div className="flex-1 overflow-y-auto border rounded p-4 mb-4 bg-gray-50">
        {messages.map((m, i) => (
          <div key={i} className={`mb-2 ${m.type === 'user' ? 'text-right' : 'text-left'}`}>
            <span className={`inline-block px-3 py-2 rounded ${m.type === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'}`}>
              {m.text}
            </span>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          className="flex-1 border p-2 rounded"
          placeholder="Type your symptoms..."
          onKeyDown={e => { if (e.key === 'Enter') handleSend(); }}
        />
        <button onClick={handleSend} className="bg-blue-600 text-white px-4 py-2 rounded">Send</button>
      </div>
    </div>
  );
};

export default SymptomChatbot;
