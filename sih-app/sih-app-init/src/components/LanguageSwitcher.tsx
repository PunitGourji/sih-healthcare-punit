import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSwitcher: React.FC = () => {
  const { i18n, t } = useTranslation();
  const change = (e: React.ChangeEvent<HTMLSelectElement>) => i18n.changeLanguage(e.target.value);
  return (
    <div className="flex items-center gap-2">
      <label className="text-sm">{t('language')}:</label>
      <select value={i18n.language} onChange={change} className="border rounded p-1">
        <option value="en">English</option>
        <option value="hi">हिन्दी</option>
      </select>
    </div>
  );
};

export default LanguageSwitcher;