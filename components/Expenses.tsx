import React, { useState } from 'react';
import { Expense } from '../types';

interface ExpensesProps {
  expenses: Expense[];
  onAddExpense: (expense: Expense) => void;
}

const Expenses: React.FC<ExpensesProps> = ({ expenses, onAddExpense }) => {
  const [filter, setFilter] = useState<'All' | 'OPEX' | 'CAPEX'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredExpenses = expenses.filter(expense => {
    const matchesFilter = filter === 'All' || expense.category === filter;
    const matchesSearch = expense.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          expense.type.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleAddClick = () => {
    const title = prompt("Expense Title:");
    if(!title) return;
    const amountStr = prompt("Amount:");
    if(!amountStr) return;
    const category = confirm("Is this CAPEX? Click OK for CAPEX, Cancel for OPEX") ? "CAPEX" : "OPEX";
    
    const newExpense: Expense = {
        id: Date.now().toString(),
        title,
        description: "Manually added",
        amount: parseFloat(amountStr),
        category: category as 'OPEX' | 'CAPEX',
        type: "General",
        date: new Date().toISOString().split('T')[0]
    };
    onAddExpense(newExpense);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-teal-400">Expenses</h1>
        <p className="text-gray-500 font-medium">Manage your expenses here!</p>
      </header>

      <button 
        onClick={handleAddClick}
        className="bg-white text-teal-400 border border-teal-400 px-6 py-2 rounded-full font-bold shadow-sm hover:bg-teal-50 transition-colors mb-6"
      >
        + Add Expense
      </button>

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
        <div className="relative w-full md:w-1/3">
          <input 
            type="text" 
            placeholder="Search expenses..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:border-teal-400 text-gray-600"
          />
          <svg className="absolute left-3 top-2.5 h-5 w-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="flex space-x-2">
          {['All', 'OPEX', 'CAPEX'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-6 py-1.5 rounded-full text-sm font-bold transition-all ${
                filter === f 
                ? 'bg-gray-500 text-white' 
                : 'bg-white text-gray-400 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredExpenses.map((expense) => (
          <div key={expense.id} className="bg-white p-5 rounded-2xl shadow-sm flex flex-col md:flex-row justify-between items-center border-l-8 border-transparent hover:border-l-8 transition-all hover:border-teal-200">
             {/* Left color bar indicator */}
            <div className={`absolute left-0 top-0 bottom-0 w-2 rounded-l-2xl h-full ${expense.category === 'OPEX' ? 'bg-orange-300' : 'bg-teal-300'}`}></div>

            <div className="flex items-center w-full relative pl-4">
                 <div className={`h-16 w-2 rounded-l-lg absolute -left-5 ${expense.category === 'OPEX' ? 'bg-orange-300' : 'bg-teal-300'}`}></div>
                 
                 <div className={`w-16 h-16 rounded-lg flex-shrink-0 mr-4 ${expense.category === 'OPEX' ? 'bg-orange-300' : 'bg-teal-300'}`}></div>

                 <div className="flex-1">
                    <h3 className={`text-lg font-bold ${expense.category === 'OPEX' ? 'text-orange-300' : 'text-teal-300'}`}>{expense.title}</h3>
                    <p className="text-gray-400 text-sm">{expense.description}</p>
                    <p className="text-gray-300 text-xs mt-1">{expense.date}</p>
                 </div>
            </div>

            <div className="text-right mt-4 md:mt-0 min-w-[120px]">
                <p className="text-2xl font-bold text-orange-300">₱{expense.amount.toLocaleString()}</p>
                <div className="flex justify-end mt-1">
                     <span className={`text-[10px] px-3 py-1 rounded-full font-bold uppercase text-white ${expense.category === 'OPEX' ? 'bg-orange-300' : 'bg-teal-300'}`}>
                        {expense.category}
                    </span>
                </div>
            </div>
          </div>
        ))}

        {filteredExpenses.length === 0 && (
            <div className="text-center py-10 text-gray-400">No expenses found.</div>
        )}
      </div>
    </div>
  );
};

export default Expenses;
