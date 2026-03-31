import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import toast from 'react-hot-toast';
import { teacherLogin } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card, { CardHeader, CardBody } from '../components/ui/Card';

export default function TeacherLogin() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await teacherLogin(form);
      login(res.data.access_token, 'teacher', res.data.user_id);
      toast.success('Welcome back!');
      navigate(`/teacher/${res.data.user_id}`);
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-emerald-50 flex items-center justify-center">
              <LogIn className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Teacher Login</h1>
              <p className="text-sm text-gray-500">Access your teacher portal</p>
            </div>
          </div>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Email" name="email" type="email" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Input label="Password" name="password" type="password" value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <Button type="submit" loading={loading} className="w-full">
              Sign In
            </Button>
            <p className="text-center text-sm text-gray-500">
              Don't have an account?{' '}
              <Link to="/teacher/signup" className="text-indigo-600 hover:text-indigo-700 font-medium">
                Register
              </Link>
            </p>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
