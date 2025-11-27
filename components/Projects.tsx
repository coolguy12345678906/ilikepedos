import React from 'react';
import { Project } from '../types';

interface ProjectsProps {
  projects: Project[];
}

const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const activeCount = projects.filter(p => p.status === 'In Progress').length;
  const completedCount = projects.filter(p => p.status === 'Completed').length;
  const totalBudget = projects.reduce((acc, curr) => acc + curr.totalBudget, 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'bg-teal-100 text-teal-500';
      case 'Completed': return 'bg-green-100 text-green-500';
      case 'Planned': return 'bg-gray-100 text-gray-500';
      default: return 'bg-red-100 text-red-500';
    }
  };

  const formatCurrency = (amount: number) => `₱${amount.toLocaleString()}`;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="mb-8 flex justify-between items-end">
        <div>
            <h1 className="text-3xl font-bold text-teal-400">Projects</h1>
            <p className="text-gray-500 font-medium">Manage barangay projects here!</p>
        </div>
        
        {/* Top Stats - Floating right on desktop */}
        <div className="hidden lg:flex space-x-4">
             <div className="bg-white px-6 py-4 rounded-xl shadow-sm border-l-4 border-teal-400">
                <p className="text-xs text-gray-400 font-bold uppercase">Total Budget</p>
                <p className="text-xl font-bold text-orange-400">{formatCurrency(totalBudget)}</p>
             </div>
             <div className="bg-white px-6 py-4 rounded-xl shadow-sm border-l-4 border-orange-400">
                <p className="text-xs text-gray-400 font-bold uppercase">Active Projects</p>
                <p className="text-xl font-bold text-orange-400">{activeCount}</p>
             </div>
             <div className="bg-white px-6 py-4 rounded-xl shadow-sm border-l-4 border-green-400">
                <p className="text-xs text-gray-400 font-bold uppercase">Completed Projects</p>
                <p className="text-xl font-bold text-orange-400">{completedCount}</p>
             </div>
        </div>
      </header>
      
      <button 
        onClick={() => alert('Feature coming soon: Create New Project')}
        className="bg-white text-teal-400 border border-teal-400 px-6 py-2 rounded-full font-bold shadow-sm hover:bg-teal-50 transition-colors"
      >
        + New Project
      </button>

      <div className="grid grid-cols-1 gap-6">
        {projects.map((project) => (
          <div key={project.id} className={`bg-white rounded-2xl shadow-sm p-6 border-l-8 ${project.status === 'In Progress' ? 'border-teal-400' : 'border-orange-400'}`}>
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-white-800">{project.name}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
            </div>
            
            <p className="text-gray-500 text-sm mb-6">{project.description}</p>

            <div className="mb-2 flex justify-between text-xs font-bold text-gray-500">
              <span>Budget used</span>
              <span>{formatCurrency(project.budgetUsed)} / {formatCurrency(project.totalBudget)}</span>
            </div>
            
            <div className="w-full bg-gray-100 rounded-full h-3 mb-2 relative overflow-hidden">
               {/* Background bar */}
               <div className="absolute top-0 left-0 h-full bg-gray-200 w-full"></div>
               {/* Active bar */}
              <div 
                className={`${project.status === 'In Progress' ? 'bg-teal-400' : 'bg-orange-300'} h-3 rounded-full transition-all duration-1000`} 
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>

            <div className="flex justify-between items-center text-xs mt-2">
                <div className="font-semibold text-white-400" style={{color: 'white'}}>
                  {/* Spacer */} .
                </div>
                <span className="font-bold text-white-500" style={{color: 'white'}}>
                    {project.progress.toFixed(1)}% of budget used
                </span>
                 <span className="font-bold text-white-500 text-white">
                   Progress {project.progress}%
                </span>
            </div>
             <div className="flex justify-between items-center text-xs mt-1">
                <div className="font-semibold text-gray-400">
                  {project.progress.toFixed(1)}% of budget used
                </div>
                 <span className="font-bold text-white" style={{color: project.status === 'In Progress' ? '#4FD1C5' : '#F6AD55'}}>
                   {project.progress}%
                </span>
            </div>


            <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-50">
               <div className="flex items-center text-gray-400 text-xs font-semibold">
                   <span className="mr-2">📅</span> {project.date}
               </div>
               <button className="text-teal-400 text-sm font-bold hover:underline">
                   View Details
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
