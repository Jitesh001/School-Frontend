import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { studentSignup, uploadFileLocal } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Card, { CardHeader, CardBody } from '../components/ui/Card';

const standardOptions = Array.from({ length: 10 }, (_, i) => ({
  value: String(i + 1),
  label: `Standard ${i + 1}`,
}));

export default function StudentSignup() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    first_name: '', middle_name: '', surname: '',
    address_line1: '', address_line2: '',
    dob: '', standard: '', parent_mobile: '',
    email: '', password: '', confirm_password: '',
  });
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const errs = {};
    if (!form.first_name.trim()) errs.first_name = 'Required';
    if (!form.surname.trim()) errs.surname = 'Required';
    if (!form.address_line1.trim()) errs.address_line1 = 'Required';
    if (!form.dob) errs.dob = 'Required';
    if (!form.standard) errs.standard = 'Required';
    if (!form.parent_mobile || form.parent_mobile.length < 10) errs.parent_mobile = 'Valid mobile required';
    if (!form.email.includes('@')) errs.email = 'Valid email required';
    if (form.password.length < 6) errs.password = 'Min 6 characters';
    if (form.password !== form.confirm_password) errs.confirm_password = 'Passwords do not match';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      let profilePhotoUrl = null;
      if (profilePhoto) {
        const uploadRes = await uploadFileLocal(profilePhoto, 'profile-photos');
        profilePhotoUrl = uploadRes.data.url;
      }

      const payload = {
        ...form,
        standard: parseInt(form.standard),
        profile_photo_url: profilePhotoUrl,
      };
      delete payload.confirm_password;

      const res = await studentSignup(payload);
      login(res.data.access_token, 'student', res.data.user_id);
      toast.success('Account created successfully!');
      navigate(`/student/${res.data.user_id}`);
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-indigo-50 flex items-center justify-center">
              <UserPlus className="h-5 w-5 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Student Registration</h1>
              <p className="text-sm text-gray-500">Create your student account</p>
            </div>
          </div>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input label="First Name *" name="first_name" value={form.first_name}
                onChange={handleChange} error={errors.first_name} />
              <Input label="Middle Name" name="middle_name" value={form.middle_name}
                onChange={handleChange} />
              <Input label="Surname *" name="surname" value={form.surname}
                onChange={handleChange} error={errors.surname} />
            </div>

            <Input label="Address Line 1 *" name="address_line1" value={form.address_line1}
              onChange={handleChange} error={errors.address_line1} />
            <Input label="Address Line 2" name="address_line2" value={form.address_line2}
              onChange={handleChange} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Date of Birth *" name="dob" type="date" value={form.dob}
                onChange={handleChange} error={errors.dob} />
              <Select label="Standard *" name="standard" value={form.standard}
                onChange={handleChange} options={standardOptions} placeholder="Select Standard"
                error={errors.standard} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Parent's Mobile *" name="parent_mobile" type="tel"
                value={form.parent_mobile} onChange={handleChange} error={errors.parent_mobile} />
              <Input label="Email (Gmail) *" name="email" type="email"
                value={form.email} onChange={handleChange} error={errors.email} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Password *" name="password" type="password"
                value={form.password} onChange={handleChange} error={errors.password} />
              <Input label="Confirm Password *" name="confirm_password" type="password"
                value={form.confirm_password} onChange={handleChange} error={errors.confirm_password} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Profile Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setProfilePhoto(e.target.files[0])}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4
                  file:rounded-lg file:border-0 file:text-sm file:font-medium
                  file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
              />
            </div>

            <div className="pt-4">
              <Button type="submit" loading={loading} className="w-full">
                Create Account
              </Button>
            </div>

            <p className="text-center text-sm text-gray-500">
              Already registered?{' '}
              <Link to="/student/login" className="text-indigo-600 hover:text-indigo-700 font-medium">
                Sign In
              </Link>
            </p>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}
