import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { User, Mail, Book, Award, Clock } from 'lucide-react';
import { MOCK_COURSES, MOCK_LIVE_CLASSES } from '@/src/utils/constants';

const Profile: React.FC = () => {
  const { user } = useAuth();
  const recordedCourses = MOCK_COURSES.filter(c => c.enrolled);
  const liveCourses = MOCK_LIVE_CLASSES.filter(c => c.enrolled);
  const AllCourses = recordedCourses.length + liveCourses.length

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-8">
        My Profile
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* User Info Card */}
        <div className="col-span-1 card h-fit p-6">
          <div className="flex flex-col items-center">
            <div className="
              w-24 h-24 rounded-full
              bg-primary/10 dark:bg-primary/20
              flex items-center justify-center
              text-primary text-3xl font-bold mb-4
            ">
              {user?.firstName?.[0]}
            </div>

            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {user?.firstName} {user?.lastName}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 capitalize">
              {user?.role}
            </p>

            <div className="w-full space-y-4">
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <Mail className="w-5 h-5 text-slate-400" />
                <span className="text-sm">{user?.email}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <User className="w-5 h-5 text-slate-400" />
                <span className="text-sm">Student ID: 882910</span>
              </div>
            </div>

            <button
              className="
                mt-8 w-full py-2 rounded-lg text-sm font-medium
                border border-default
                text-slate-700 dark:text-slate-300
                hover:bg-slate-50 dark:hover:bg-slate-800
                transition-colors
              "
            >
              Edit Profile
            </button>
          </div>
        </div>

        {/* Stats & Activity */}
        <div className="col-span-1 md:col-span-2 space-y-8">
          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-4">
            <div className="card flex flex-col items-center justify-center py-6">
              <Book className="w-6 h-6 text-blue-500 mb-2" />
              <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                {AllCourses}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Enrolled Courses
              </span>
            </div>

            <div className="card flex flex-col items-center justify-center py-6">
              <Clock className="w-6 h-6 text-orange-500 mb-2" />
              <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                12h
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Learning Time
              </span>
            </div>

            <div className="card flex flex-col items-center justify-center py-6">
              <Award className="w-6 h-6 text-primary mb-2" />
              <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                2
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Certificates
              </span>
            </div>
          </div>

          {/* Enrolled Courses */}
          <div className="card overflow-hidden">
            <div className="
              px-6 py-4 flex justify-between items-center
              border-b border-default
            ">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                Current Progress
              </h3>
              <button className="text-primary text-sm font-medium hover:underline">
                View All
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="
                    p-6 transition-colors
                    hover:bg-slate-50 dark:hover:bg-slate-800
                  "
                >
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium text-slate-900 dark:text-slate-100">
                      Advanced Django Rest Framework
                    </h4>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      75%
                    </span>
                  </div>

                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: '75%' }}
                    />
                  </div>

                  <div className="mt-2 text-xs text-slate-400">
                    Last accessed: 2 days ago
                  </div>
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
