import React from 'react';
import { Project, Expense } from '../types';

interface DashboardProps {
  expenses: Expense[];
  projects: Project[];
}

const Dashboard: React.FC<DashboardProps> = ({ expenses, projects }) => {
  const totalOpex = expenses.filter(e => e.category === 'OPEX').reduce((acc, curr) => acc + curr.amount, 0);
  const totalCapex = expenses.filter(e => e.category === 'CAPEX').reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpenses = totalOpex + totalCapex;
  
  const opexBudget = 200000;
  const capexBudget = 500000;
  
  const opexPercent = (totalOpex / opexBudget) * 100;
  const capexPercent = (totalCapex / capexBudget) * 100;

  const activeProjects = projects.filter(p => p.status === 'In Progress').length;
  const recentExpenses = expenses.slice(0, 5);

  const formatCurrency = (amount: number) => {
    return `₱${amount.toLocaleString()}`;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-teal-400">Dashboard</h1>
        <p className="text-gray-500 font-medium">Budget overview - November 2025</p>
      </header>

      {/* Top Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: CAPEX & OPEX */}
        <div className="space-y-6">
          {/* CAPEX Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-teal-100">
            <div className="flex justify-between items-start mb-2">
              <span className="text-teal-400 font-bold text-sm tracking-wide">CAPEX</span>
            </div>
            <div className="flex items-end space-x-2 mb-1">
              <span className="text-3xl font-bold text-gray-800">{formatCurrency(totalCapex)}</span>
              <span className="text-gray-400 text-sm mb-1">/ {formatCurrency(capexBudget)}</span>
            </div>
            
            <div className="w-full bg-gray-100 rounded-full h-2.5 mb-2 mt-4">
              <div className="bg-teal-400 h-2.5 rounded-full" style={{ width: `${capexPercent}%` }}></div>
            </div>
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-teal-400">{capexPercent.toFixed(1)}% used</span>
              <span className="text-gray-400">₱{(capexBudget - totalCapex).toLocaleString()} remaining</span>
            </div>
          </div>

          {/* OPEX Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-orange-100">
            <div className="flex justify-between items-start mb-2">
              <span className="text-orange-400 font-bold text-sm tracking-wide">OPEX</span>
            </div>
            <div className="flex items-end space-x-2 mb-1">
              <span className="text-3xl font-bold text-gray-800">{formatCurrency(totalOpex)}</span>
              <span className="text-gray-400 text-sm mb-1">/ {formatCurrency(opexBudget)}</span>
            </div>
            
            <div className="w-full bg-gray-100 rounded-full h-2.5 mb-2 mt-4">
              <div className="bg-orange-400 h-2.5 rounded-full" style={{ width: `${opexPercent}%` }}></div>
            </div>
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-orange-400">{opexPercent.toFixed(1)}% used</span>
              <span className="text-gray-400">₱{(opexBudget - totalOpex).toLocaleString()} remaining</span>
            </div>
          </div>
        </div>

        {/* Middle Column: Total & Counters */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-2xl shadow-sm h-full flex flex-col justify-between">
             <div>
                <p className="text-gray-400 font-bold text-sm">Total Expenses</p>
                <h2 className="text-4xl font-extrabold text-gray-800 mt-2">{formatCurrency(totalExpenses)}</h2>
             </div>
             <div>
                <p className="text-gray-400 font-bold text-sm">Remaining</p>
                <h2 className="text-4xl font-extrabold text-teal-400 mt-2">{formatCurrency((capexBudget + opexBudget) - totalExpenses)}</h2>
             </div>
             
             <div className="flex space-x-4 mt-8">
                <div className="flex-1 bg-gray-50 rounded-xl p-4 text-center">
                    <p className="text-xs text-gray-400 font-bold uppercase">Projects</p>
                    <p className="text-2xl font-bold text-orange-400">{activeProjects}</p>
                </div>
                <div className="flex-1 bg-gray-50 rounded-xl p-4 text-center">
                    <p className="text-xs text-gray-400 font-bold uppercase">Transactions</p>
                    <p className="text-2xl font-bold text-teal-400">{expenses.length}</p>
                </div>
             </div>
          </div>
        </div>

        {/* Right Column: Recent Activity */}
        <div className="space-y-6">
           {/* Recent Expenses List */}
           <div className="bg-white p-6 rounded-2xl shadow-sm">
             <h3 className="font-bold text-gray-700 mb-4">Recent Expenses</h3>
             <div className="space-y-4">
               {recentExpenses.map(expense => (
                 <div key={expense.id} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                   <div>
                     <p className="text-sm font-bold text-gray-700">{expense.title}</p>
                     <p className="text-xs text-gray-400">{expense.date}</p>
                   </div>
                   <div className="text-right">
                     <p className="text-sm font-bold text-orange-400">{formatCurrency(expense.amount)}</p>
                     <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${expense.category === 'CAPEX' ? 'bg-teal-100 text-teal-500' : 'bg-orange-100 text-orange-500'}`}>
                        {expense.category}
                     </span>
                   </div>
                 </div>
               ))}
             </div>
           </div>

           {/* Project Snapshot */}
            <div className="bg-white p-6 rounded-2xl shadow-sm">
             <h3 className="font-bold text-gray-700 mb-4">Active Projects</h3>
             <div className="space-y-4">
               {projects.slice(0, 3).map(project => (
                 <div key={project.id}>
                    <div className="flex justify-between text-xs mb-1">
                        <span className="font-bold text-gray-700">{project.name}</span>
                        <span className={project.status === 'In Progress' ? 'text-teal-400 font-bold' : 'text-green-500 font-bold'}>
                            {project.status === 'In Progress' ? 'Active' : project.status}
                        </span>
                    </div>
                    <div className="text-right text-xs text-gray-400 mb-1">₱{project.totalBudget.toLocaleString()}</div>
                 </div>
               ))}
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
