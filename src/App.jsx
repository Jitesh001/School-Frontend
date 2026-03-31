import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import StudentSignup from './pages/StudentSignup';
import StudentLogin from './pages/StudentLogin';
import StudentInfo from './pages/StudentInfo';
import TeacherSignup from './pages/TeacherSignup';
import TeacherLogin from './pages/TeacherLogin';
import TeacherInfo from './pages/TeacherInfo';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/student/signup" element={<StudentSignup />} />
            <Route path="/student/login" element={<StudentLogin />} />
            <Route path="/student/:id" element={<StudentInfo />} />
            <Route path="/teacher/signup" element={<TeacherSignup />} />
            <Route path="/teacher/login" element={<TeacherLogin />} />
            <Route path="/teacher/:id" element={<TeacherInfo />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  );
}
