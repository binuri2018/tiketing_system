import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { UploadCloud, X } from 'lucide-react';

const TicketCreationPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Maintenance',
    priority: 'Low',
  });
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    
    // Check max files
    if (files.length + selectedFiles.length > 3) {
      setError("Maximum 3 files allowed.");
      return;
    }
    
    setError(null);
    const newFiles = [...files, ...selectedFiles];
    setFiles(newFiles);
    
    // Generate previews
    const filePreviews = newFiles.map(file => URL.createObjectURL(file));
    setPreviews(filePreviews);
  };

  const removeFile = (index) => {
    const newFiles = [...files];
    const newPreviews = [...previews];
    
    newFiles.splice(index, 1);
    newPreviews.splice(index, 1);
    
    setFiles(newFiles);
    setPreviews(newPreviews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = new FormData();
    
    // Spring Boot expects ticket as application/json in a multipart request if we use @RequestPart
    // Alternatively we can stringify and append.
    payload.append('ticket', new Blob([JSON.stringify({
      ...formData,
      createdBy: 'StudentUser' // Simulating current user ID
    })], { type: "application/json" }));

    files.forEach(file => {
      payload.append('files', file);
    });

    try {
      await api.post('/tickets', payload, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      navigate('/');
    } catch (err) {
      console.error(err);
      setError("Failed to create ticket. Please verify backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto glass-card animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6 border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">Report an Incident</h2>
        <p className="text-gray-500 text-sm mt-1">Please provide details about the issue you are facing.</p>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 text-sm flex items-center">
          <span className="font-semibold mr-2">Error:</span> {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Title <span className="text-red-500">*</span></label>
          <input
            type="text"
            name="title"
            required
            value={formData.title}
            onChange={handleInputChange}
            placeholder="E.g. Leaking pipe in Dorm A"
            className="input-field"
            maxLength={100}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className="input-field"
            >
              <option value="Maintenance">Maintenance</option>
              <option value="IT">IT Support</option>
              <option value="Cleaning">Cleaning & Janitorial</option>
              <option value="Security">Security</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Priority</label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleInputChange}
              className="input-field"
            >
              <option value="Low">Low - Not urgent</option>
              <option value="Medium">Medium - Needs attention soon</option>
              <option value="High">High - Urgent</option>
              <option value="Critical">Critical - Safety/Security risk</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Description <span className="text-red-500">*</span></label>
          <textarea
            name="description"
            required
            rows={5}
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Please detail the issue..."
            className="input-field resize-none"
          />
        </div>

        {/* File Upload section */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Attachments (Images, Max 3)</label>
          
          <div className="relative border-2 border-dashed border-teal-200 rounded-xl p-6 bg-teal-50/50 flex flex-col items-center justify-center text-center transition hover:bg-teal-50">
            <UploadCloud size={36} className="text-teal-400 mb-2" />
            <p className="text-sm text-gray-600">Drag & drop or click to upload</p>
            <p className="text-xs text-gray-400 mt-1">PNG, JPG, JPEG up to 5MB each</p>
            
            <input 
              type="file" 
              multiple 
              accept="image/*"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={handleFileChange}
              disabled={files.length >= 3}
            />
          </div>

          {/* Previews */}
          {previews.length > 0 && (
            <div className="flex gap-4 mt-4">
              {previews.map((preview, idx) => (
                <div key={idx} className="relative w-24 h-24 rounded-lg overflow-hidden border border-gray-200 shadow-sm group">
                  <img src={preview} alt="upload preview" className="w-full h-full object-cover" />
                  <button 
                    type="button"
                    onClick={() => removeFile(idx)}
                    className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-4 border-t flex justify-end gap-3">
          <button type="button" onClick={() => navigate('/')} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="btn-primary min-w-[120px]">
            {loading ? "Submitting..." : "Submit Ticket"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TicketCreationPage;
