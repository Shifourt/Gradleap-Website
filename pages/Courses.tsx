import React from 'react';
import CourseCard from '../components/CourseCard';
import { MOCK_COURSES } from '../utils/constants';
import { Search, Filter } from 'lucide-react';

const Courses: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Filter */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Explore Courses</h1>
          <p className="text-gray-500 max-w-2xl mb-8">
            Deep dive into specialized topics ranging from fundamental programming to advanced research methodologies.
          </p>
          
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row gap-4 justify-between items-center">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search for courses..." 
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>
            
            <div className="flex gap-4 w-full md:w-auto">
              <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 font-medium">
                <Filter className="w-4 h-4" /> Filters
              </button>
              <select className="px-4 py-2.5 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 font-medium bg-transparent focus:outline-none">
                <option>Sort by: Popular</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
              </select>
            </div>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_COURSES.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
          {/* Duplicating for UI fullness */}
          {MOCK_COURSES.map((course) => (
            <CourseCard key={`dup-${course.id}`} {...course} id={course.id + 10} />
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <button className="px-8 py-3 border border-gray-200 bg-white text-gray-600 font-medium rounded-lg hover:border-primary hover:text-primary transition-colors">
                Load More Courses
            </button>
        </div>
      </div>
    </div>
  );
};

export default Courses;