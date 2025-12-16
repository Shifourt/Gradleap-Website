import React from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { User, Mail, Book, Award, Clock } from 'lucide-react';

const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Profile</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* User Info Card */}
        <div className="col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary text-3xl font-bold mb-4">
              {user?.firstName?.[0]}
            </div>
            <h2 className="text-xl font-bold text-gray-900">{user?.firstName} {user?.lastName}</h2>
            <p className="text-gray-500 text-sm mb-6 capitalize">{user?.role}</p>
            
            <div className="w-full space-y-4">
              <div className="flex items-center gap-3 text-gray-600">
                <Mail className="w-5 h-5 text-gray-400" />
                <span className="text-sm">{user?.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <User className="w-5 h-5 text-gray-400" />
                <span className="text-sm">Student ID: 882910</span>
              </div>
            </div>

            <button className="mt-8 w-full py-2 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50">
                Edit Profile
            </button>
          </div>
        </div>

        {/* Stats & Activity */}
        <div className="col-span-1 md:col-span-2 space-y-8">
          
          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center py-6">
                <Book className="w-6 h-6 text-blue-500 mb-2" />
                <span className="text-2xl font-bold text-gray-900">4</span>
                <span className="text-xs text-gray-500">Enrolled Courses</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center py-6">
                <Clock className="w-6 h-6 text-orange-500 mb-2" />
                <span className="text-2xl font-bold text-gray-900">12h</span>
                <span className="text-xs text-gray-500">Learning Time</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-col items-center justify-center py-6">
                <Award className="w-6 h-6 text-primary mb-2" />
                <span className="text-2xl font-bold text-gray-900">2</span>
                <span className="text-xs text-gray-500">Certificates</span>
            </div>
          </div>

          {/* Enrolled Courses */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-50 flex justify-between items-center">
                <h3 className="font-semibold text-gray-900">Current Progress</h3>
                <button className="text-primary text-sm font-medium hover:underline">View All</button>
            </div>
            <div className="divide-y divide-gray-50">
                {[1, 2, 3].map((item) => (
                    <div key={item} className="p-6 hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-center mb-2">
                            <h4 className="font-medium text-gray-900">Advanced Django Rest Framework</h4>
                            <span className="text-xs font-semibold text-gray-500">75%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }}></div>
                        </div>
                        <div className="mt-2 text-xs text-gray-400">Last accessed: 2 days ago</div>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;