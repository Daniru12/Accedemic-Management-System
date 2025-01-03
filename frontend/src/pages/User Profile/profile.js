import React from "react";
import { Mail, Phone, MapPin, Book, Award } from "lucide-react";
export function Profile() {
  return (
    <div className="space-y-6">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Profile</h1>
      </header>
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-6">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              alt="Profile"
              className="w-24 h-24 rounded-full"
            />
            <div>
              <h2 className="text-2xl font-semibold">MKC Fernando</h2>
              <p className="text-gray-500">Software Engineering Student</p>
              <div className="flex gap-4 mt-4">
                <div className="flex items-center gap-2 text-gray-500">
                  <Mail size={16} />
                  <span>kavinfernando@example.com</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <Phone size={16} />
                  <span>+1 234 567 890</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <MapPin size={16} />
                  <span>New York, USA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Academic Information</h3>
            <div className="space-y-4">
              <div>
                <p className="text-gray-500">Student ID</p>
                <p className="font-medium">CS2023001</p>
              </div>
              <div>
                <p className="text-gray-500">Program</p>
                <p className="font-medium">Bachelor of Software Engineering</p>
              </div>
              <div>
                <p className="text-gray-500">Year</p>
                <p className="font-medium">3rd Year</p>
              </div>
              <div>
                <p className="text-gray-500">GPA</p>
                <p className="font-medium">3.8/4.0</p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Current Courses</h3>
            <div className="space-y-4">
              {[1, 2, 3].map((course) => (
                <div key={course} className="flex items-center gap-4">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <Book className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <p className="font-medium">Advanced Algorithms</p>
                    <p className="text-sm text-gray-500">Prof. Michael Smith</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="p-6 border-t border-gray-200">
          <h3 className="text-lg font-semibold mb-4">Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((achievement) => (
              <div key={achievement} className="flex items-center gap-4">
                <div className="p-2 bg-yellow-50 rounded-lg">
                  <Award className="text-yellow-600" size={20} />
                </div>
                <div>
                  <p className="font-medium">Dean's List</p>
                  <p className="text-sm text-gray-500">Fall 2023</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
