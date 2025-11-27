import React from 'react';
import { Project } from '../types';

interface CommunityProps {
  projects: Project[];
}

const Community: React.FC<CommunityProps> = ({ projects }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-teal-400">Community Dashboard</h1>
        <p className="text-gray-500 font-medium">Shared projects and community updates</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-6">
            <h2 className="font-bold text-gray-700 text-lg">Shared Projects</h2>
            
            {projects.map(project => (
                <div key={project.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-500 font-bold">
                                👤
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-800 text-sm">{project.name}</h3>
                                <p className="text-xs text-gray-400">Shared by {project.sharedBy || 'Anonymous'}</p>
                            </div>
                        </div>
                        <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-[10px] font-bold">
                            {project.status}
                        </span>
                    </div>

                    <p className="text-sm text-gray-500 mb-6">
                        {project.description}
                    </p>

                    <div className="flex justify-between text-xs font-bold text-gray-400 mb-1">
                        <span>BUDGET</span>
                        <span>PROGRESS</span>
                    </div>
                    <div className="flex justify-between items-end mb-4">
                        <span className="font-bold text-gray-800">₱{project.budgetUsed.toLocaleString()} / ₱{project.totalBudget.toLocaleString()}</span>
                        <span className="font-bold text-teal-400">{project.progress}%</span>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                        <span className="text-xs text-gray-400">{project.date}</span>
                        <button className="text-teal-400 text-xs font-bold hover:underline">View Details</button>
                    </div>
                </div>
            ))}
        </div>

        {/* Sidebar Stats */}
        <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="font-bold text-teal-400 text-sm mb-4">Recent Community Updates</h3>
                <div className="space-y-4">
                    <div className="border-l-2 border-blue-400 pl-3 py-1">
                        <p className="text-xs font-bold text-gray-700"><span className="text-gray-900">Juan Dela Cruz</span> shared <span className="text-blue-500">Barangay Hall Renovation</span> project</p>
                        <p className="text-[10px] text-gray-400 mt-1">1/10/2024</p>
                    </div>
                    <div className="border-l-2 border-purple-400 pl-3 py-1">
                        <p className="text-xs font-bold text-gray-700"><span className="text-gray-900">Maria Santos</span> added new expense to <span className="text-purple-500">Youth Development Program</span></p>
                        <p className="text-[10px] text-gray-400 mt-1">1/8/2024</p>
                    </div>
                     <div className="border-l-2 border-green-400 pl-3 py-1">
                        <p className="text-xs font-bold text-gray-700"><span className="text-gray-900">Pedro Garcia</span> completed <span className="text-green-500">Street Improvement Project</span></p>
                        <p className="text-[10px] text-gray-400 mt-1">1/2/2024</p>
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="text-xs font-bold text-gray-400 uppercase mb-1">TOTAL SHARED PROJECTS</p>
                <p className="text-3xl font-bold text-gray-800">{projects.length}</p>
            </div>

             <div className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="text-xs font-bold text-gray-400 uppercase mb-1">ACTIVE CONTRIBUTORS</p>
                <p className="text-3xl font-bold text-teal-400">3</p>
            </div>

             <div className="bg-white p-6 rounded-2xl shadow-sm">
                <p className="text-xs font-bold text-gray-400 uppercase mb-1">TOTAL COMMUNITY BUDGET</p>
                <p className="text-2xl font-bold text-orange-400">₱630,000</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
