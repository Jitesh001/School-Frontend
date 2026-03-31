import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, LogOut, LayoutDashboard, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';

export default function Navbar() {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <BookOpen className="h-8 w-8 text-indigo-600" />
            <div>
              <span className="text-lg font-bold text-gray-900">Nutan Vidya Mandir</span>
              <span className="hidden sm:inline text-xs text-gray-500 ml-2">Excellence in Education</span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link to="/dashboard" className="text-gray-600 hover:text-indigo-600 transition-colors p-2">
              <LayoutDashboard className="h-5 w-5" />
            </Link>

            {auth ? (
              <>
                <Link
                  to={`/${auth.userType}/${auth.userId}`}
                  className="text-gray-600 hover:text-indigo-600 transition-colors p-2"
                >
                  <User className="h-5 w-5" />
                </Link>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-1" />
                  Logout
                </Button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/student/login">
                  <Button variant="ghost" size="sm">Student Login</Button>
                </Link>
                <Link to="/teacher/login">
                  <Button variant="outline" size="sm">Teacher Login</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
