import React, { useState } from 'react';
import styles from './css/RegisterStudent.module.css';
import { 
  registrationFormDefaults, 
  gradeOptions, 
  batchOptions 
} from './js/studentRegistrationData';

import { 
  UserPlus, 
  User, 
  BookOpen, 
  Users, 
  Phone, 
  Mail, 
  IndianRupee, 
  Calendar,
  Upload,
  X,
  Camera
} from 'lucide-react';

const RegisterStudent = () => {
  const [formData, setFormData] = useState(registrationFormDefaults);
  const [imagePreview, setImagePreview] = useState(null);
  const [status, setStatus] = useState({ loading: false, success: false, error: null });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle Image Selection and Preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type (Images only)
      if (!file.type.startsWith('image/')) {
        alert('Please upload a valid image file (PNG, JPG, JPEG).');
        return;
      }

      // Read file for preview and form state
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData((prev) => ({ ...prev, studentImage: file }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Remove Selected Image
  const handleRemoveImage = () => {
    setImagePreview(null);
    setFormData((prev) => ({ ...prev, studentImage: null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted Data with Image:', formData);
    setStatus({ loading: false, success: true, error: null });
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <UserPlus size={24} color="#4f46e5" />
        </div>
        <div>
          <h2 className={styles.title}>Register New Student</h2>
          <p className={styles.subtitle}>Add a new student to track attendance, fee schedules, and performance.</p>
        </div>
      </div>

      {status.success && (
        <div className={styles.alertSuccess}>
          ✓ Student successfully registered in the portal!
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form}>
        
        {/* --- Photo Upload Section --- */}
        <div className={styles.formGroup}>
          <label className={styles.label}>Student Photo</label>
          <div className={styles.photoUploadWrapper} style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div 
              style={{
                width: '90px',
                height: '90px',
                borderRadius: '50%',
                backgroundColor: '#f1f5f9',
                border: '2px dashed #cbd5e1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                position: 'relative'
              }}
            >
              {imagePreview ? (
                <img 
                  src={imagePreview} 
                  alt="Student Preview" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              ) : (
                <Camera size={32} color="#94a3b8" />
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label 
                htmlFor="photo-upload" 
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#f8fafc',
                  border: '1px solid #cbd5e1',
                  padding: '8px 16px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: '600',
                  color: '#334155',
                  cursor: 'pointer'
                }}
              >
                <Upload size={16} /> Choose Photo
              </label>
              <input 
                id="photo-upload" 
                type="file" 
                accept="image/*" 
                onChange={handleImageChange} 
                style={{ display: 'none' }} 
              />
              {imagePreview && (
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    background: 'none',
                    border: 'none',
                    color: '#dc2626',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    padding: 0
                  }}
                >
                  <X size={14} /> Remove Photo
                </button>
              )}
              <span style={{ fontSize: '11px', color: '#94a3b8' }}>JPG, PNG or JPEG (Max 2MB)</span>
            </div>
          </div>
        </div>

        {/* Full Name */}
        <div className={styles.formGroup}>
          <label className={styles.label}>Full Name *</label>
          <div className={styles.inputWrapper}>
            <User size={18} className={styles.inputIcon} />
            <input
              type="text"
              name="fullName"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="e.g. Rahul Sharma"
              className={styles.input}
            />
          </div>
        </div>

        {/* Grade & Batch Row */}
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Grade / Class *</label>
            <div className={styles.inputWrapper}>
              <BookOpen size={18} className={styles.inputIcon} />
              <select
                name="gradeClass"
                value={formData.gradeClass}
                onChange={handleChange}
                className={styles.select}
              >
                {gradeOptions.map((grade, index) => (
                  <option key={index} value={grade}>{grade}</option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Batch / Section *</label>
            <div className={styles.inputWrapper}>
              <Users size={18} className={styles.inputIcon} />
              <select
                name="batchSection"
                value={formData.batchSection}
                onChange={handleChange}
                className={styles.select}
              >
                {batchOptions.map((batch, index) => (
                  <option key={index} value={batch}>{batch}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Parent Phone & Email Row */}
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Parent Contact Number *</label>
            <div className={styles.inputWrapper}>
              <Phone size={18} className={styles.inputIcon} />
              <input
                type="tel"
                name="parentPhone"
                required
                pattern="[0-9]{10}"
                value={formData.parentPhone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Parent Email (Optional)</label>
            <div className={styles.inputWrapper}>
              <Mail size={18} className={styles.inputIcon} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="parent@example.com"
                className={styles.input}
              />
            </div>
          </div>
        </div>

        {/* Fee & Joining Date Row */}
        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Monthly Fee (₹) *</label>
            <div className={styles.inputWrapper}>
              <IndianRupee size={18} className={styles.inputIcon} />
              <input
                type="number"
                name="monthlyFee"
                required
                min="0"
                value={formData.monthlyFee}
                onChange={handleChange}
                placeholder="2500"
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Joining Date *</label>
            <div className={styles.inputWrapper}>
              <Calendar size={18} className={styles.inputIcon} />
              <input
                type="date"
                name="joiningDate"
                required
                value={formData.joiningDate}
                onChange={handleChange}
                className={styles.input}
              />
            </div>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={status.loading} 
          className={styles.submitBtn}
        >
          {status.loading ? 'Registering...' : 'Register Student'}
        </button>
      </form>
    </div>
  );
};

export default RegisterStudent;