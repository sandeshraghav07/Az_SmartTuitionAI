import React, { useState } from 'react';
import styles from './css/StudentSearchDetails.module.css';
import { initialStudentResult } from './js/studentDetailsData';

import { 
  Search, User, Phone, Hash, Mail, BookOpen, 
  GraduationCap, Calendar, CheckCircle2, AlertCircle, ChevronDown 
} from 'lucide-react';

const StudentSearchDetails = () => {
  const [query, setQuery] = useState('Rohan Verma');
  const [student, setStudent] = useState(initialStudentResult);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching student for:', query);
  };

  return (
    <div className={styles.container}>
      {/* Top Navbar */}
      <header className={styles.headerBar}>
        <h1 className={styles.pageTitle}>Student Search</h1>
        <div className={styles.adminProfile}>
          <div className={styles.adminAvatar}>
            <User size={16} />
          </div>
          <span>Admin</span>
          <ChevronDown size={14} />
        </div>
      </header>

      {/* 1. Search Box */}
      <div className={styles.card}>
        <label className={styles.searchLabel}>Search by Name / Contact Number / Student ID</label>
        <form onSubmit={handleSearch} className={styles.searchGroup}>
          <input
            type="text"
            className={styles.searchInput}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter search term..."
          />
          <button type="submit" className={styles.searchBtn}>
            <Search size={16} /> Search
          </button>
        </form>
      </div>

      {/* 2. Student Details Profile Card */}
      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Student Details</h2>
        <div className={styles.profileLayout}>
          <img 
            src={student.avatarUrl} 
            alt={student.name} 
            className={styles.profileImage} 
          />

          <div className={styles.infoGrid}>
            <div className={styles.infoRow}>
              <User className={styles.infoIcon} />
              <span className={styles.infoLabel}>Name</span>
              <span className={styles.infoValue}>{student.name}</span>
            </div>

            <div className={styles.infoRow}>
              <GraduationCap className={styles.infoIcon} />
              <span className={styles.infoLabel}>Class</span>
              <span className={styles.infoValue}>{student.class}</span>
            </div>

            <div className={styles.infoRow}>
              <Phone className={styles.infoIcon} />
              <span className={styles.infoLabel}>Contact Number</span>
              <span className={styles.infoValue}>{student.contactNumber}</span>
            </div>

            <div className={styles.infoRow}>
              <BookOpen className={styles.infoIcon} />
              <span className={styles.infoLabel}>Course</span>
              <span className={styles.infoValue}>{student.course}</span>
            </div>

            <div className={styles.infoRow}>
              <Hash className={styles.infoIcon} />
              <span className={styles.infoLabel}>Student ID</span>
              <span className={styles.infoValue}>{student.studentId}</span>
            </div>

            <div className={styles.infoRow}>
              <Calendar className={styles.infoIcon} />
              <span className={styles.infoLabel}>Admission Date</span>
              <span className={styles.infoValue}>{student.admissionDate}</span>
            </div>

            <div className={styles.infoRow}>
              <Mail className={styles.infoIcon} />
              <span className={styles.infoLabel}>Email</span>
              <span className={styles.infoValue}>{student.email}</span>
            </div>

            <div className={styles.infoRow}>
              <User className={styles.infoIcon} />
              <span className={styles.infoLabel}>Status</span>
              <span className={styles.activeStatus}>{student.status}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Fee Details Table (Last 3 Months) */}
      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Fee Details (Last 3 Months)</h2>
        <div className={styles.tableContainer}>
          <table className={styles.feeTable}>
            <thead>
              {/* Row 1: Month Headers */}
              <tr>
                <th rowSpan="2" className={styles.feeTypeCol} style={{ width: '18%' }}>Fee Type</th>
                {student.feeMonths.map((m, idx) => (
                  <th key={idx} colSpan="3" className={styles.headerMonth}>{m.month}</th>
                ))}
              </tr>

              {/* Row 2: Sub-headers */}
              <tr>
                {student.feeMonths.map((_, idx) => (
                  <React.Fragment key={idx}>
                    <th className={styles.subHeader}>Due (₹)</th>
                    <th className={styles.subHeader}>Paid (₹)</th>
                    <th className={styles.subHeader}>Status</th>
                  </React.Fragment>
                ))}
              </tr>
            </thead>

            <tbody>
              {/* Tuition Fee Row */}
              <tr>
                <td className={styles.feeTypeCol}>Tuition Fee</td>
                {student.feeMonths.map((m, idx) => {
                  const item = m.fees.find(f => f.type === "Tuition Fee");
                  return (
                    <React.Fragment key={idx}>
                      <td>{item.due}</td>
                      <td>{item.paid}</td>
                      <td>
                        {item.status === 'Paid' ? (
                          <span className={styles.paidBadge}>
                            <CheckCircle2 size={12} /> Paid
                          </span>
                        ) : (
                          <span className={styles.notPaidBadge}>
                            <AlertCircle size={12} /> Not Paid
                          </span>
                        )}
                      </td>
                    </React.Fragment>
                  );
                })}
              </tr>

              {/* Other Fee Row */}
              <tr>
                <td className={styles.feeTypeCol}>Other Fee</td>
                {student.feeMonths.map((m, idx) => {
                  const item = m.fees.find(f => f.type === "Other Fee");
                  return (
                    <React.Fragment key={idx}>
                      <td>{item.due}</td>
                      <td>{item.paid}</td>
                      <td>
                        {item.status === 'Paid' ? (
                          <span className={styles.paidBadge}>
                            <CheckCircle2 size={12} /> Paid
                          </span>
                        ) : (
                          <span className={styles.notPaidBadge}>
                            <AlertCircle size={12} /> Not Paid
                          </span>
                        )}
                      </td>
                    </React.Fragment>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentSearchDetails;