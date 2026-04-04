import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Pencil, X, Save, User } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  getStudent, updateStudent, addStudentDocument, deleteStudentDocument, getFileUrl
} from '../services/api';
import { useFetch } from '../hooks/useFetch';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Avatar from '../components/ui/Avatar';
import Card, { CardHeader, CardBody } from '../components/ui/Card';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import DocumentTable from '../components/forms/DocumentTable';

export default function StudentInfo() {
  const { id } = useParams();
  const { data: student, loading, error, refetch } = useFetch(() => getStudent(id), [id]);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (student) {
      setForm({
        first_name: student.first_name,
        middle_name: student.middle_name,
        surname: student.surname,
        address_line1: student.address_line1,
        address_line2: student.address_line2,
        dob: student.dob,
        standard: student.standard,
        parent_mobile: student.parent_mobile,
      });
    }
  }, [student]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateStudent(id, { ...form, standard: parseInt(form.standard) });
      toast.success('Profile updated');
      setIsEditing(false);
      refetch();
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  const handleAddDoc = async (fileName, s3Key) => {
    await addStudentDocument(id, fileName, s3Key);
    refetch();
  };

  const handleDeleteDoc = async (docId) => {
    await deleteStudentDocument(id, docId);
    toast.success('Document removed');
    refetch();
  };

  if (loading) return <div className="flex justify-center py-20"><LoadingSpinner size="lg" /></div>;
  if (error) return <div className="text-center py-20 text-red-600">Error: {error}</div>;
  if (!student) return <div className="text-center py-20 text-gray-500">Student not found</div>;

  const fullName = `${student.first_name} ${student.middle_name} ${student.surname}`.trim();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Profile Header */}
      <Card className="mb-6">
        <CardBody className="flex flex-col sm:flex-row items-center gap-6">
          <Avatar name={fullName} src={getFileUrl(student.profile_photo_url)} size="xl" />
          <div className="text-center sm:text-left flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{fullName}</h1>
            <p className="text-gray-500">Standard {student.standard} | {student.email}</p>
            <p className="text-xs text-gray-400 mt-1">
              Joined {new Date(student.created_at).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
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
                <Input label="Standard" type="number" min="1" max="10" value={form.standard}
                  onChange={(e) => setForm({ ...form, standard: e.target.value })} />
                <Input label="Parent Mobile" value={form.parent_mobile}
                  onChange={(e) => setForm({ ...form, parent_mobile: e.target.value })} />
              </div>
              <div className="flex justify-end">
                <Button onClick={handleSave} loading={saving}>
                  <Save className="h-4 w-4 mr-1" /> Save Changes
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              <InfoRow label="First Name" value={student.first_name} />
              <InfoRow label="Middle Name" value={student.middle_name || '—'} />
              <InfoRow label="Surname" value={student.surname} />
              <InfoRow label="Date of Birth" value={new Date(student.dob).toLocaleDateString('en-IN')} />
              <InfoRow label="Standard" value={`Standard ${student.standard}`} />
              <InfoRow label="Parent Mobile" value={student.parent_mobile} />
              <InfoRow label="Email" value={student.email} />
              <InfoRow label="Address" value={`${student.address_line1}${student.address_line2 ? ', ' + student.address_line2 : ''}`} />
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
            documents={student.documents}
            isEditing={isEditing}
            onAdd={handleAddDoc}
            onDelete={handleDeleteDoc}
            uploadFolder="documents/students"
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
