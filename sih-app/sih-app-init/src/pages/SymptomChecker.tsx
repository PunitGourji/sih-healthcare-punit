// src/pages/SymptomChecker.tsx
import React from 'react';
import SymptomChatbot from '../components/SymptomChatbot/SymptomChatbot';

const SymptomChecker: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <SymptomChatbot />
    </div>
  );
};

export default SymptomChecker;
