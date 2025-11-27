import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Projects from './components/Projects';
import Expenses from './components/Expenses';
import Calendar from './components/Calendar';
import Reports from './components/Reports';
import Courses from './components/Courses';
import Community from './components/Community';
import Settings from './components/Settings';
import { ViewState, Project, Expense, Course } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Mock Data
  const [projects] = useState<Project[]>([
    {
        id: '1',
        name: 'Barangay Hall Renovation',
        description: 'Complete renovation of the main barangay hall building including electrical and plumbing upgrades to ensure safety and modernize the facility for better public service.',
        status: 'In Progress',
        budgetUsed: 120000,
        totalBudget: 250000,
        progress: 67.5,
        date: '1/10/2024',
        sharedBy: 'Juan Dela Cruz'
    },
    {
        id: '2',
        name: 'Street Lighting Project',
        description: 'Installation of LED street lights on main roads.',
        status: 'In Progress',
        budgetUsed: 45000,
        totalBudget: 180000,
        progress: 25,
        date: '2025-11-18',
        sharedBy: 'Admin'
    },
    {
        id: '3',
        name: 'Youth Development Program',
        description: 'Annual program for skills training and development of barangay youth, focusing on computer literacy, sportsmanship, and leadership workshops.',
        status: 'Planned',
        budgetUsed: 80000,
        totalBudget: 200000,
        progress: 40,
        date: '1/8/2024',
        sharedBy: 'Maria Santos'
    },
    {
        id: '4',
        name: 'Street Improvement Project',
        description: 'Road repairs and installation of proper drainage system along Mabini Street to prevent flooding during the rainy season.',
        status: 'Completed',
        budgetUsed: 150000,
        totalBudget: 180000,
        progress: 100,
        date: '1/2/2024',
        sharedBy: 'Pedro Garcia'
    },
    {
        id: '5',
        name: 'Health Center Equipment',
        description: 'Purchase of medical equipment for barangay health center.',
        status: 'Completed',
        budgetUsed: 150000,
        totalBudget: 150000,
        progress: 100,
        date: '2025-11-09',
        sharedBy: 'Admin'
    }
  ]);

  const [expenses, setExpenses] = useState<Expense[]>([
    { id: '1', title: 'Office Supplies', description: 'Papers, pens, and other materials.', amount: 15000, category: 'OPEX', type: 'Supplies', date: '2024-01-15' },
    { id: '2', title: 'Computer Equipment', description: 'New laptops and monitors for staff.', amount: 85000, category: 'CAPEX', type: 'Equipment', date: '2024-01-14' },
    { id: '3', title: 'Utilities', description: 'Electricity and water bills.', amount: 12000, category: 'OPEX', type: 'Utilities', date: '2024-01-13' },
    { id: '4', title: 'Building Renovation', description: 'Materials for hall renovation.', amount: 120000, category: 'CAPEX', type: 'Infrastructure', date: '2024-01-12' },
    { id: '5', title: 'Vehicle Maintenance', description: 'Routine checkup for patrol car.', amount: 8000, category: 'OPEX', type: 'Maintenance', date: '2024-01-11' },
    { id: '6', title: 'Street Light Bulbs', description: 'Replacement LED bulbs.', amount: 5000, category: 'OPEX', type: 'Maintenance', date: '2024-01-10' },
  ]);

  const [courses] = useState<Course[]>([
      { id: '1', title: 'Budget Planning Basics', description: 'Budget Planning Fundamentals for Barangay Leaders', level: 'Beginner', duration: '3 hours', students: 45 },
      { id: '2', title: 'CAPEX vs OPEX Management', description: 'Advanced CAPEX vs OPEX Management for Barangay Officials', level: 'Intermediate', duration: '4 hours', students: 32 },
      { id: '3', title: 'Project Financial Tracking', description: 'Advanced Project Financial Tracking and Monitoring', level: 'Advanced', duration: '5 hours', students: 28 },
      { id: '4', title: 'Community Financial Transparency', description: 'Building Trust Through Financial Transparency', level: 'Intermediate', duration: '4.5 hours', students: 51 },
  ]);

  const handleAddExpense = (newExpense: Expense) => {
    setExpenses([newExpense, ...expenses]);
  };

  const renderView = () => {
    switch(currentView) {
      case 'dashboard': return <Dashboard expenses={expenses} projects={projects} />;
      case 'projects': return <Projects projects={projects} />;
      case 'expenses': return <Expenses expenses={expenses} onAddExpense={handleAddExpense} />;
      case 'calendar': return <Calendar />;
      case 'reports': return <Reports expenses={expenses} />;
      case 'courses': return <Courses courses={courses} />;
      case 'community': return <Community projects={projects} />;
      case 'settings': return <Settings />;
      default: return <Dashboard expenses={expenses} projects={projects} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F7FAFC]">
      <Sidebar 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 lg:p-10 transition-all duration-300">
        {renderView()}
      </main>
    </div>
  );
}

export default App;
