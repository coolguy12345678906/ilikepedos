import React from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Expense } from '../types';

interface ReportsProps {
  expenses: Expense[];
}

const Reports: React.FC<ReportsProps> = ({ expenses }) => {
  // Mock data for the chart to match screenshot visualization
  const data = [
    { name: 'Jan', value: 35000, type: 'OPEX' },
    { name: 'Feb', value: 55000, type: 'CAPEX' },
    { name: 'Mar', value: 25000, type: 'OPEX' },
    { name: 'Apr', value: 75000, type: 'CAPEX' },
    { name: 'May', value: 30000, type: 'OPEX' },
    { name: 'Jun', value: 65000, type: 'CAPEX' },
  ];

  const totalConsumed = 466000;
  const budgetRemaining = 134000;

  const handleExport = () => {
    // Basic CSV export simulation
    const headers = "Category,Amount,Date\n";
    const rows = expenses.map(e => `${e.category},${e.amount},${e.date}`).join("\n");
    const csvContent = "data:text/csv;charset=utf-8," + headers + rows;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "sikap_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="mb-8 flex justify-between items-start">
        <div>
            <h1 className="text-3xl font-bold text-teal-400">Reports & Analytics</h1>
            <p className="text-gray-500 font-medium">Financial insights and data visualization</p>
        </div>
        <button 
            onClick={handleExport}
            className="bg-gray-800 text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-gray-700 flex items-center gap-2"
        >
            <span className="text-lg">↓</span> Export to CSV
        </button>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-xs text-gray-400 font-bold uppercase mb-1">Total Consumed</p>
            <h3 className="text-2xl font-bold text-teal-400">₱{totalConsumed.toLocaleString()}</h3>
            <p className="text-[10px] text-gray-400 mt-1">77.7% of available budget</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-xs text-gray-400 font-bold uppercase mb-1">Budget Remaining</p>
            <h3 className="text-2xl font-bold text-orange-300">₱{budgetRemaining.toLocaleString()}</h3>
            <p className="text-[10px] text-gray-400 mt-1">22.3% remaining</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-xs text-gray-400 font-bold uppercase mb-1">Avg Monthly</p>
            <h3 className="text-2xl font-bold text-gray-700">₱95,000</h3>
            <p className="text-[10px] text-gray-400 mt-1">Average monthly expense</p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-xs text-gray-400 font-bold uppercase mb-1">Project Success</p>
            <h3 className="text-2xl font-bold text-green-500">54.5%</h3>
            <p className="text-[10px] text-gray-400 mt-1">12 of 22 projects</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-gray-700">Monthly Trends</h3>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-teal-300"></div>
                    <span className="text-xs text-gray-400">Expenses</span>
                </div>
            </div>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} barSize={40}>
                        <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{fill: '#A0AEC0', fontSize: 12}} 
                            dy={10}
                        />
                        <Tooltip 
                            cursor={{fill: 'transparent'}}
                            contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
                        />
                        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.type === 'CAPEX' ? '#81E6D9' : '#81E6D9'} fillOpacity={entry.type === 'OPEX' ? 0.5 : 1} />
                            ))}
                            {/* Background bar simulation */}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Right Side Stats */}
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="font-bold text-gray-700 mb-4 text-sm">CAPEX vs OPEX</h3>
                
                <div className="mb-4">
                    <div className="flex justify-between text-xs mb-1 font-bold text-teal-500">
                        <span>CAPEX</span>
                        <span>79.0%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2 mb-1">
                        <div className="bg-teal-400 h-2 rounded-full" style={{ width: '79%' }}></div>
                    </div>
                    <p className="text-[10px] text-gray-400">₱368,000 of total expenses</p>
                </div>

                <div>
                    <div className="flex justify-between text-xs mb-1 font-bold text-orange-400">
                        <span>OPEX</span>
                        <span>21.0%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2 mb-1">
                        <div className="bg-orange-300 h-2 rounded-full" style={{ width: '21%' }}></div>
                    </div>
                    <p className="text-[10px] text-gray-400">₱98,000 of total expenses</p>
                </div>
            </div>

            <div className="bg-teal-400 p-6 rounded-2xl shadow-sm text-white">
                <h3 className="font-bold mb-1">Projected Savings</h3>
                <p className="text-xs opacity-80 mb-4">Expected year-end savings</p>
                <h2 className="text-3xl font-extrabold">₱-540,000</h2>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
