import { useState } from 'react';
import { FileText, Trash2, Upload } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../ui/Button';
import { uploadFileLocal } from '../../services/api';

export default function DocumentTable({
  documents,
  isEditing,
  onAdd,
  onDelete,
  uploadFolder = 'documents',
}) {
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const res = await uploadFileLocal(file, uploadFolder);
      await onAdd(res.data.file_name || file.name, res.data.s3_key);
      toast.success('Document uploaded');
    } catch {
      toast.error('Upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-700">Documents</h3>
        {isEditing && (
          <label className="cursor-pointer">
            <input type="file" className="hidden" onChange={handleFileUpload} disabled={uploading} />
            <span className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium
              bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors">
              <Upload className="h-3 w-3" />
              {uploading ? 'Uploading...' : 'Upload'}
            </span>
          </label>
        )}
      </div>

      {documents.length === 0 ? (
        <p className="text-sm text-gray-400 py-4 text-center">No documents uploaded</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 px-3 text-gray-500 font-medium">File Name</th>
                <th className="text-left py-2 px-3 text-gray-500 font-medium">Uploaded</th>
                {isEditing && <th className="text-right py-2 px-3 text-gray-500 font-medium">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {documents.map((doc) => (
                <tr key={doc.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-2 px-3">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-gray-400" />
                      <span>{doc.file_name}</span>
                    </div>
                  </td>
                  <td className="py-2 px-3 text-gray-500">
                    {new Date(doc.uploaded_at).toLocaleDateString()}
                  </td>
                  {isEditing && (
                    <td className="py-2 px-3 text-right">
                      <button
                        onClick={() => onDelete(doc.id)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
