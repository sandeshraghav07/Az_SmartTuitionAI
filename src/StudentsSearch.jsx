import React, { useState } from 'react';
import styles from './css/StudentsSearch.module.css';
import RegisterStudent from './RegisterStudent';
import StudentSearchDetails from './StudentSearchDetails';
import { GraduationCap, User, ChevronDown, Search } from 'lucide-react';

const StudentsSearch = () => {
  const [currentView, setCurrentView] = useState('search'); // 'search' | 'details' | 'register'
  const [studentName, setStudentName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    // Navigate directly to the Student Details view
    setCurrentView('details');
  };

  // 1. Render Registration Form View
  if (currentView === 'register') {
    return (
      <div style={{ padding: '20px' }}>
        <button 
          onClick={() => setCurrentView('search')}
          style={{
            marginBottom: '16px',
            background: 'none',
            border: 'none',
            color: '#1d4ed8',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '14px'
          }}
        >
          ← Back to Search
        </button>
        <RegisterStudent />
      </div>
    );
  }

  // 2. Render Student Search Details View (When Search is Clicked)
  if (currentView === 'details') {
    return (
      <div>
        <div style={{ padding: '16px 24px 0 24px', maxWidth: '1000px', margin: '0 auto' }}>
          <button 
            onClick={() => setCurrentView('search')}
            style={{
              background: 'none',
              border: 'none',
              color: '#1d4ed8',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '14px'
            }}
          >
            ← Back to Search
          </button>
        </div>
        <StudentSearchDetails />
      </div>
    );
  }

  // 3. Render Initial Search Input View
  return (
    <div className={styles.pageWrapper}>
      {/* Top Navbar */}
      <header className={styles.topNavbar}>
        <div className={styles.brandLogo}>
          <GraduationCap size={24} color="#ffffff" />
          <span>Student Management</span>
        </div>

        <div className={styles.teacherDropdown}>
          <User size={18} />
          <span>Teacher</span>
          <ChevronDown size={14} />
        </div>
      </header>

      {/* Main Content Area */}
      <main className={styles.contentArea}>
        {/* Search Card */}
        <div className={styles.searchCard}>
          <h1 className={styles.title}>Search Student</h1>
          <p className={styles.subtitle}>Search student by name or mobile number</p>

          <form onSubmit={handleSearch}>
            <div className={styles.inputGrid}>
              <div className={styles.fieldGroup}>
                <label>Student Name</label>
                <input
                  type="text"
                  placeholder="Enter student name"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className={styles.input}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label>Mobile Number</label>
                <input
                  type="tel"
                  placeholder="Enter mobile number"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  className={styles.input}
                />
              </div>
            </div>

            <button type="submit" className={styles.searchBtn}>
              <Search size={18} />
              Search
            </button>
          </form>
        </div>

        {/* New Student Banner */}
        <div className={styles.registerBanner}>
          <User size={20} color="#1d4ed8" />
          <span>
            New student?{' '}
            <button 
              className={styles.registerLink} 
              onClick={() => setCurrentView('register')}
            >
              Register here.
            </button>
          </span>
        </div>
      </main>
    </div>
  );
};

export default StudentsSearch;