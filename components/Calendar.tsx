import React, { useState } from 'react';

const Calendar: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<number | null>(27);

  // Mock generation of calendar days for November 2025
  const days = [];
  // Starting empty slots for alignment (Nov 1 2025 is a Saturday)
  for(let i=0; i<6; i++) days.push(null);
  for(let i=1; i<=30; i++) days.push(i);

  const handleAddEvent = () => {
    alert("Add Event Modal would open here.");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-teal-400">Calendar</h1>
        <p className="text-gray-500 font-medium">Manage your schedule and events</p>
      </header>

      <button 
        onClick={handleAddEvent}
        className="bg-white text-teal-400 border border-teal-400 px-6 py-2 rounded-full font-bold shadow-sm hover:bg-teal-50 transition-colors mb-6"
      >
        + Add Event
      </button>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Calendar Grid */}
        <div className="flex-1 bg-white p-6 rounded-2xl shadow-sm">
            <div className="flex justify-between items-center mb-8 px-4">
                <button className="text-gray-400 hover:text-gray-600 font-bold">{'<'}</button>
                <h2 className="text-xl font-bold text-gray-700 tracking-wide">NOVEMBER 2025</h2>
                <button className="text-gray-400 hover:text-gray-600 font-bold">{'>'}</button>
            </div>

            <div className="grid grid-cols-7 gap-4 mb-4">
                {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => (
                    <div key={d} className="text-center text-xs font-bold text-gray-400">{d}</div>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-4">
                {days.map((day, index) => (
                    <div key={index} className="aspect-square flex justify-center items-center">
                        {day && (
                            <button 
                                onClick={() => setSelectedDate(day)}
                                className={`w-10 h-10 rounded-lg flex flex-col justify-center items-center text-sm font-medium transition-all
                                    ${selectedDate === day 
                                        ? 'bg-teal-400 text-white shadow-md transform scale-110' 
                                        : 'text-gray-700 hover:bg-gray-100'}
                                `}
                            >
                                {day}
                                {day === 27 && selectedDate !== 27 && <div className="w-1 h-1 bg-orange-400 rounded-full mt-1"></div>}
                                {selectedDate === day && <div className="w-1 h-1 bg-white rounded-full mt-1"></div>}
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>

        {/* Sidebar Event List */}
        <div className="w-full lg:w-80 space-y-4">
            <div className="bg-white p-6 rounded-2xl shadow-sm h-full">
                <div className="mb-6">
                    <p className="text-xs font-bold text-gray-400 uppercase mb-1">EVENTS FOR</p>
                    <h3 className="text-xl font-bold text-teal-400">Thu, Nov {selectedDate || 27}</h3>
                </div>

                {selectedDate === 27 ? (
                    <div className="bg-gray-50 p-4 rounded-xl border-l-4 border-orange-400 mb-4">
                        <h4 className="font-bold text-gray-800 text-sm">Barangay Meeting</h4>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed">Monthly meeting with barangay councilors regarding budget allocation.</p>
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-400 text-sm">No events for this day.</div>
                )}

                <button 
                    onClick={handleAddEvent}
                    className="w-full border-2 border-dashed border-gray-200 text-gray-400 font-bold py-3 rounded-xl hover:border-teal-400 hover:text-teal-400 transition-colors text-sm"
                >
                    + Add Event
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
