import React from 'react';
import { Course } from '../types';
import { BookOpen, User } from 'lucide-react';

interface CoursesProps {
  courses: Course[];
}

const Courses: React.FC<CoursesProps> = ({ courses }) => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="mb-8 flex justify-between items-start">
        <div>
            <h1 className="text-3xl font-bold text-teal-400">Financial Literacy Courses</h1>
            <p className="text-gray-500 font-medium">Enhance your financial management skills with our comprehensive courses</p>
        </div>
        <button className="hidden md:block bg-white text-teal-400 border border-teal-400 px-6 py-2 rounded-full font-bold shadow-sm hover:bg-teal-50 transition-colors">
            + Add New Course
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
            <div key={course.id} className="bg-white p-6 rounded-2xl shadow-sm flex flex-col justify-between h-full hover:shadow-md transition-shadow">
                <div>
                    <div className="flex justify-between items-start mb-4">
                         <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase
                            ${course.level === 'Beginner' ? 'bg-green-100 text-green-600' : 
                              course.level === 'Intermediate' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}
                         `}>
                             {course.level}
                         </span>
                         <BookOpen size={16} className="text-orange-300" />
                    </div>
                    
                    <h3 className="font-bold text-gray-800 text-lg mb-2">{course.title}</h3>
                    <p className="text-sm text-gray-500 mb-6 line-clamp-2">{course.description}</p>
                </div>

                <div>
                    <div className="flex justify-between items-center text-xs text-gray-400 mb-4">
                        <div className="flex items-center gap-1">
                            <span>🕒</span> {course.duration}
                        </div>
                        <div className="flex items-center gap-1">
                            <User size={12} /> {course.students}
                        </div>
                    </div>

                    <button className="w-full bg-teal-400 text-white font-bold py-3 rounded-xl hover:bg-teal-500 transition-colors shadow-md shadow-teal-100">
                        View Course
                    </button>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
