import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

// Mock Data
const doctorsData = [
  { id: 1, name: 'Dr. Alice smith', specialization: 'Cardiologist', available: true, rating: 4.8 },
  { id: 2, name: 'Dr. John Doe', specialization: 'Dermatologist', available: true, rating: 4.5 },
  { id: 3, name: 'Dr. Mary Johnson', specialization: 'GP', available: false, rating: 4.2 },
];

const upcomingAppointments = [
  { id: 1, doctor: 'Dr. Alice Smith', date: '2025-09-10', time: '10:30 AM', type: 'Video Call' },
  { id: 2, doctor: 'Dr. John Doe', date: '2025-09-12', time: '2:00 PM', type: 'In-person' },
];

const healthTips = [
  'Drink 8 glasses of water daily.',
  'Maintain social distancing and wear masks.',
  'Book regular checkups with your doctor.',
  'Include fruits and vegetables in your diet.',
];

const Home: React.FC<{ darkMode: boolean }> = ({ darkMode }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeAppointment, setActiveAppointment] = useState<number | null>(null);

  const features = [
    {
      title: 'Video Consultation',
      description: 'Consult doctors via video call in real-time.',
      action: () => navigate('/consultation'),
      bg: 'bg-blue-100 hover:bg-blue-200 dark:bg-blue-800 dark:hover:bg-blue-700',
    },
    {
      title: 'Search Pharmacy',
      description: 'Check medicine availability at nearby pharmacies.',
      action: () => navigate('/pharmacy'),
      bg: 'bg-green-100 hover:bg-green-200 dark:bg-green-800 dark:hover:bg-green-700',
    },
    {
      title: 'Medical History',
      description: 'View your past medical records and reports.',
      action: () => navigate('/medical-history'),
      bg: 'bg-yellow-100 hover:bg-yellow-200 dark:bg-yellow-900 dark:hover:bg-yellow-800',
    },
    {
      title: 'Book Appointment',
      description: 'Schedule appointments with your preferred doctor.',
      action: () => navigate('/book-appointment'),
      bg: 'bg-purple-100 hover:bg-purple-200 dark:bg-purple-900 dark:hover:bg-purple-800',
    },
  ];

  return (
    <div className={`max-w-7xl mx-auto p-10 space-y-10 ${darkMode ? 'bg-gray-900 text-gray-200' : 'bg-gray-50 text-gray-900'} transition-colors duration-300`}>
      
      {/* Header */}
      <header className="text-center">
        <h1 className="text-5xl font-extrabold mb-4">{t('welcome', { defaultValue: 'Welcome to Telemedicine App' })}</h1>
        <p className="text-2xl">{`Quick access to doctors, pharmacies, and your health records.`}</p>
      </header>

      {/* Quick Search */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search doctors, symptoms, or pharmacy..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full max-w-2xl p-4 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200"
        />
      </div>

      {/* Features Cards */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
  {features.map((feature, idx) => (
    <div
      key={idx}
      onClick={feature.action}
      className={`${feature.bg} dark:bg-gray-800 dark:hover:bg-gray-700 cursor-pointer p-8 rounded-2xl shadow-lg transition transform hover:scale-105`}
    >
      <h2 className="text-3xl font-bold mb-3 text-gray-800 dark:text-gray-100">
        {feature.title}
      </h2>
      <p className="text-gray-700 dark:text-gray-300 text-lg">{feature.description}</p>
    </div>
  ))}
</div>

{/* Upcoming Appointments */}
<section className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6 transition-colors duration-300">
  <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">Upcoming Appointments</h2>
  {upcomingAppointments.length > 0 ? (
    <ul className="space-y-4">
      {upcomingAppointments.map((app) => (
        <li
          key={app.id}
          className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 flex justify-between items-center hover:shadow-md transition-colors duration-300"
        >
          <div>
            <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-100">{app.doctor}</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm">{`${app.date} | ${app.time} | ${app.type}`}</p>
          </div>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            onClick={() => navigate('/consultation')}
          >
            Join
          </button>
        </li>
      ))}
    </ul>
  ) : (
    <p className="text-gray-500 dark:text-gray-400">No upcoming appointments</p>
  )}
</section>


      {/* Big Card Video Call Modal */}
      {activeAppointment && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl w-11/12 md:w-2/3 shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Video Consultation</h2>
            <p className="mb-6">
              {`Consulting with ${upcomingAppointments.find((a) => a.id === activeAppointment)?.doctor}`}
            </p>
            <div className="w-full h-96 md:h-[500px] rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <span className="text-6xl">🎥</span>
            </div>
            <div className="mt-6 flex justify-end gap-4">
              <button
                onClick={() => setActiveAppointment(null)}
                className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                End Call
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Featured Doctors */}
      <section className={`rounded-2xl shadow p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <h2 className="text-2xl font-bold mb-4">Featured Doctors</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {doctorsData.map((doctor) => (
            <div
              key={doctor.id}
              className={`p-4 rounded-xl shadow hover:shadow-lg transition cursor-pointer ${doctor.available ? 'bg-green-50 dark:bg-green-900' : 'bg-gray-100 dark:bg-gray-700 opacity-50 cursor-not-allowed'}`}
              onClick={() => doctor.available && navigate('/consultation')}
            >
              <h3 className="font-semibold text-lg">{doctor.name}</h3>
              <p>{doctor.specialization}</p>
              <p className="text-yellow-600 font-semibold">{doctor.rating} ⭐</p>
              {!doctor.available && <p className="text-red-500 font-medium mt-1">Unavailable</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Health Tips */}
      <section className={`p-6 rounded-2xl shadow ${darkMode ? 'bg-gray-800' : 'bg-yellow-50'}`}>
        <h2 className="font-bold text-2xl mb-4">Health Tips</h2>
        <ul className="list-disc ml-6 space-y-2">
          {healthTips.map((tip, idx) => (
            <li key={idx}>{tip}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default Home;
