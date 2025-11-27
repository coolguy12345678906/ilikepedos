import React from 'react';

const Settings: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-teal-400">Settings</h1>
        <p className="text-gray-500 font-medium">Manage your application preferences</p>
      </header>

      <div className="space-y-6 max-w-4xl">
        {/* Appearance Section */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
            <h2 className="text-xl font-bold text-teal-400 mb-6">Appearance</h2>
            
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h3 className="font-bold text-gray-800 text-sm">Dark Mode</h3>
                    <p className="text-gray-400 text-xs mt-1">Switch between light and dark themes</p>
                </div>
                <button className="w-12 h-6 bg-gray-200 rounded-full relative transition-colors duration-200">
                    <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 shadow-sm"></div>
                </button>
            </div>

            <div className="flex items-center justify-between">
                <div>
                    <h3 className="font-bold text-gray-800 text-sm">Language</h3>
                    <p className="text-gray-400 text-xs mt-1">Select your preferred language</p>
                </div>
                <div className="flex space-x-2">
                    <button className="px-4 py-2 border border-teal-400 text-teal-400 text-xs font-bold rounded-lg bg-teal-50">English</button>
                    <button className="px-4 py-2 border border-gray-200 text-gray-500 text-xs font-bold rounded-lg hover:bg-gray-50">Filipino</button>
                </div>
            </div>
        </div>

        {/* Data Management */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
            <h2 className="text-xl font-bold text-teal-400 mb-6">Data Management</h2>
            
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="font-bold text-gray-800 text-sm">Export Data</h3>
                    <p className="text-gray-400 text-xs mt-1">Download all projects and expenses as an Excel file</p>
                </div>
                <button className="bg-teal-400 text-white px-6 py-3 rounded-full font-bold text-xs shadow-md shadow-teal-100 hover:bg-teal-500 transition-all flex items-center gap-2">
                    <span>↓</span> Download .xlsx
                </button>
            </div>
        </div>

        {/* Account Management */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
            <h2 className="text-xl font-bold text-teal-400 mb-6">Account Management</h2>
            
            <div className="flex gap-4">
                <button className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50">
                    Change Password
                </button>
                <button className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50">
                    Switch Account
                </button>
            </div>

            <div className="flex gap-4 mt-4">
                 <button className="flex-1 py-3 border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50">
                    Reset Data
                </button>
                <button className="flex-1 py-3 bg-red-500 text-white rounded-xl text-sm font-bold hover:bg-red-600 shadow-md shadow-red-100">
                    Log Out
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
