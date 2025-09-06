import React, { useState } from 'react';
import VideoCall from '../components/VideoCall/VideoCall';

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  bio: string;
  available: boolean;
}

interface Appointment {
  doctor: Doctor;
  date: string;
  time: string;
}

const doctorsData: Doctor[] = [
  { id: 1, name: 'Dr. Alice Smith', specialization: 'Cardiologist', bio: '10+ years experience in cardiology.', available: true },
  { id: 2, name: 'Dr. John Doe', specialization: 'Dermatologist', bio: 'Expert in skin treatments.', available: true },
  { id: 3, name: 'Dr. Mary Johnson', specialization: 'General Physician', bio: 'Friendly and experienced GP.', available: false },
];

const Consultation: React.FC = () => {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [inCall, setInCall] = useState(false);

  const bookAppointment = () => {
    if (selectedDoctor && date && time) {
      setAppointment({ doctor: selectedDoctor, date, time });
      setDate('');
      setTime('');
    } else {
      alert('Please select a doctor, date and time.');
    }
  };

  return (
    <div className="min-w-[1400px] mx-auto p-10 flex flex-col md:flex-row gap-8">
      
      {/* Doctor List Sidebar */}
      <aside className="w-full md:w-1/3 bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-semibold mb-4 text-gray-800">Select a Doctor</h2>

        <ul className="space-y-4 mb-6">
          {doctorsData.map((doctor) => (
            <li
              key={doctor.id}
              onClick={() => doctor.available && setSelectedDoctor(doctor)}
              className={`p-4 rounded-lg cursor-pointer border ${
                selectedDoctor?.id === doctor.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'
              } ${doctor.available ? '' : 'opacity-50 cursor-not-allowed'}`}
            >
              <h3 className="font-semibold text-xl">{doctor.name}</h3>
              <p className="text-sm text-gray-500">{doctor.specialization}</p>
              <p className="text-sm mt-1">{doctor.bio}</p>
              {!doctor.available && <span className="text-red-500 text-xs mt-1 block">Unavailable</span>}
            </li>
          ))}
        </ul>

        {/* Appointment Booking */}
        {selectedDoctor && selectedDoctor.available && !appointment && (
          <div className="border-t pt-4">
            <h3 className="font-semibold text-2xl mb-2">Book Appointment</h3>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border p-2 rounded w-full mb-2"
            />
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="border p-2 rounded w-full mb-2"
            />
            <button
              onClick={bookAppointment}
              className="px-5 py-3 bg-green-600 text-lg text-white rounded-lg w-full hover:bg-green-700"
            >
              Confirm Appointment
            </button>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <section className="w-full md:w-2/3 flex flex-col gap-6">
        
        {/* Appointment Card */}
        {appointment && !inCall && (
          <div className="bg-white p-6 rounded-2xl shadow-lg border flex flex-col gap-4">
            <h2 className="text-2xl font-semibold text-gray-800">
              Upcoming Appointment
            </h2>
            <p>Doctor: <span className="font-medium">{appointment.doctor.name}</span></p>
            <p>Specialization: <span className="font-medium">{appointment.doctor.specialization}</span></p>
            <p>Date: <span className="font-medium">{appointment.date}</span></p>
            <p>Time: <span className="font-medium">{appointment.time}</span></p>
            <button
              onClick={() => setInCall(true)}
              className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Start Call
            </button>
          </div>
        )}

        {/* Video Call Box */}
        {inCall && (
          <div className="bg-white p-8 rounded-2xl shadow-lg flex flex-col items-center">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">
              Consulting with {appointment?.doctor.name}
            </h2>

            <div className="w-full h-96 md:h-[600px] rounded-lg overflow-hidden border border-gray-300 flex items-center justify-center bg-gray-50">
              <VideoCall />
            </div>

            <div className="mt-6 flex gap-4">
              <button
                onClick={() => { setInCall(false); setAppointment(null); }}
                className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                End Call
              </button>
            </div>
          </div>
        )}

        {/* Placeholder when no appointment selected */}
        {!appointment && !inCall && (
          <div className="bg-gray-50 p-6 rounded-2xl shadow-lg text-center text-gray-500">
            Select a doctor and book an appointment to start a consultation.
          </div>
        )}
      </section>
    </div>
  );
};

export default Consultation;
