import { BookOpen, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-6 w-6 text-indigo-400" />
              <span className="text-lg font-bold text-white">Nutan Vidya Mandir</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Nurturing young minds since 1985. Committed to academic excellence,
              character building, and holistic development of every student.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/dashboard" className="hover:text-indigo-400 transition-colors">Dashboard</a></li>
              <li><a href="/student/signup" className="hover:text-indigo-400 transition-colors">Student Admission</a></li>
              <li><a href="/teacher/signup" className="hover:text-indigo-400 transition-colors">Teacher Registration</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-indigo-400" />
                123 Education Lane, Nashik, Maharashtra 422001
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-indigo-400" />
                +91 253 2345 678
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-indigo-400" />
                info@nutanvidyamandir.edu
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Nutan Vidya Mandir. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
