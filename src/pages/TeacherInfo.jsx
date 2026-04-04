import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Pencil, X, Save, Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  getTeacher, updateTeacher, addTeacherSubject, deleteTeacherSubject,
  addTeacherDocument, deleteTeacherDocument, getFileUrl
} from '../services/api';
import { useFetch } from '../hooks/useFetch';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Avatar from '../components/ui/Avatar';
import Card, { CardHeader, CardBody } from '../components/ui/Card';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import DocumentTable from '../components/forms/DocumentTable';

export default function TeacherInfo() {
  const { id } = useParams();
  const { data: teacher, loading, error, refetch } = useFetch(() => getTeacher(id), [id]);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [newSubject, setNewSubject] = useState('');

  useEffect(() => {
    if (teacher) {
      setForm({
        first_name: teacher.first_name,
        middle_name: teacher.middle_name,
        surname: teacher.surname,
        address_line1: teacher.address_line1,
        address_line2: teacher.address_line2,
        dob: teacher.dob,
        qualification: teacher.qualification,
        mobile: teacher.mobile,
      });
    }
  }, [teacher]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateTeacher(id, form);
      toast.success('Profile updated');
      setIsEditing(false);
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const handleAddSubject = async () => {
    if (!newSubject.trim()) return;
    try {
      await addTeacherSubject(id, { subject_name: newSubject.trim() });
      setNewSubject('');
      toast.success('Subject added');
      refetch();
    } catch (err) {
      toast.error('Failed to add subject');
    }
  };

  const handleDeleteSubject = async (subjectId) => {
    await deleteTeacherSubject(id, subjectId);
    toast.success('Subject removed');
    refetch();
  };

  const handleAddDoc = async (fileName, s3Key) => {
    await addTeacherDocument(id, fileName, s3Key);
    refetch();
  };

  const handleDeleteDoc = async (docId) => {
    await deleteTeacherDocument(id, docId);
    toast.success('Document removed');
    refetch();
  };

  if (loading) return <div className="flex justify-center py-20"><LoadingSpinner size="lg" /></div>;
  if (error) return <div className="text-center py-20 text-red-600">Error: {error}</div>;
  if (!teacher) return <div className="text-center py-20 text-gray-500">Teacher not found</div>;

  const fullName = `${teacher.first_name} ${teacher.middle_name} ${teacher.surname}`.trim();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Profile Header */}
      <Card className="mb-6">
        <CardBody className="flex flex-col sm:flex-row items-center gap-6">
          <Avatar name={fullName} src={getFileUrl(teacher.profile_photo_url)} size="xl" />
          <div className="text-center sm:text-left flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{fullName}</h1>
            <p className="text-gray-500">{teacher.qualification} | {teacher.email}</p>
            <p className="text-xs text-gray-400 mt-1">
              Joined {new Date(teacher.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <Button
            variant={isEditing ? 'danger' : 'outline'}
            size="sm"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? <><X className="h-4 w-4 mr-1" /> Cancel</> : <><Pencil className="h-4 w-4 mr-1" /> Edit</>}
          </Button>
        </CardBody>
      </Card>

      {/* Info Section */}
      <Card className="mb-6">
        <CardHeader>
          <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
        </CardHeader>
        <CardBody>
          {isEditing ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input label="First Name" value={form.first_name}
                  onChange={(e) => setForm({ ...form, first_name: e.target.value })} />
                <Input label="Middle Name" value={form.middle_name}
                  onChange={(e) => setForm({ ...form, middle_name: e.target.value })} />
                <Input label="Surname" value={form.surname}
                  onChange={(e) => setForm({ ...form, surname: e.target.value })} />
              </div>
              <Input label="Address Line 1" value={form.address_line1}
                onChange={(e) => setForm({ ...form, address_line1: e.target.value })} />
              <Input label="Address Line 2" value={form.address_line2}
                onChange={(e) => setForm({ ...form, address_line2: e.target.value })} />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Input label="Date of Birth" type="date" value={form.dob}
                  onChange={(e) => setForm({ ...form, dob: e.target.value })} />
                <Input label="Qualification" value={form.qualification}
                  onChange={(e) => setForm({ ...form, qualification: e.target.value })} />
                <Input label="Mobile" value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
              </div>
              <div className="flex justify-end">
                <Button onClick={handleSave} loading={saving}>
                  <Save className="h-4 w-4 mr-1" /> Save Changes
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              <InfoRow label="First Name" value={teacher.first_name} />
              <InfoRow label="Middle Name" value={teacher.middle_name || '—'} />
              <InfoRow label="Surname" value={teacher.surname} />
              <InfoRow label="Date of Birth" value={new Date(teacher.dob).toLocaleDateString('en-IN')} />
              <InfoRow label="Qualification" value={teacher.qualification} />
              <InfoRow label="Mobile" value={teacher.mobile} />
              <InfoRow label="Email" value={teacher.email} />
              <InfoRow label="Address" value={`${teacher.address_line1}${teacher.address_line2 ? ', ' + teacher.address_line2 : ''}`} />
            </div>
          )}
        </CardBody>
      </Card>

      {/* Teaching Subjects */}
      <Card className="mb-6">
        <CardHeader>
          <h2 className="text-lg font-semibold text-gray-900">Teaching Subjects</h2>
        </CardHeader>
        <CardBody>
          <div className="flex flex-wrap gap-2 mb-4">
            {teacher.subjects.length === 0 && (
              <p className="text-sm text-gray-400">No subjects assigned</p>
            )}
            {teacher.subjects.map((s) => (
              <span
                key={s.id}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm
                  bg-indigo-50 text-indigo-700 font-medium"
              >
                {s.subject_name}
                {isEditing && (
                  <button onClick={() => handleDeleteSubject(s.id)}
                    className="ml-1 text-indigo-400 hover:text-red-500">
                    <X className="h-3 w-3" />
                  </button>
                )}
              </span>
            ))}
          </div>
          {isEditing && (
            <div className="flex gap-2">
              <Input
                placeholder="Add a subject..."
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSubject())}
                className="flex-1"
              />
              <Button size="sm" onClick={handleAddSubject}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          )}
        </CardBody>
      </Card>

      {/* Documents Section */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-gray-900">Documents</h2>
        </CardHeader>
        <CardBody>
          <DocumentTable
            documents={teacher.documents}
            isEditing={isEditing}
            onAdd={handleAddDoc}
            onDelete={handleDeleteDoc}
            uploadFolder="documents/teachers"
          />
        </CardBody>
      </Card>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div>
      <dt className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</dt>
      <dd className="mt-0.5 text-sm text-gray-900">{value}</dd>
    </div>
  );
}
