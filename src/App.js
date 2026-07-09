import React, { useState } from 'react';
import styles from './css/Dashboard.module.css';
import { mockDashboardData } from './js/mockData';
import StudentsSearch from './StudentsSearch'; // Import the registration form component

// Icons from lucide-react
import { 
  LayoutDashboard, Users, CalendarCheck, CreditCard, Receipt, 
  LineChart, Layers, BookOpen, Megaphone, MessageSquare, 
  FileText, Bot, Settings, User, LogOut, Bell, ChevronDown, 
  Plus, Calendar, Send 
} from 'lucide-react';

const Dashboard = () => {
  // State to track the active sidebar view ('dashboard' or 'students')
  const [activeTab, setActiveTab] = useState('dashboard');

  // Safe destructuring with fallback default values
  const teacher = mockDashboardData?.teacher || { name: 'Prof. Sandesh', role: 'Teacher' };
  const metrics = mockDashboardData?.metrics || { 
    totalStudents: 128, 
    totalStudentsGrowth: 12, 
    todayAttendance: 92, 
    attendanceVsYesterday: 2, 
    pendingFees: 24750, 
    pendingCount: 23, 
    feesCollectedMonth: 145800, 
    feesGrowthVsLastMonth: 18 
  };
  const recentPayments = mockDashboardData?.recentPayments || [];
  const upcomingTests = mockDashboardData?.upcomingTests || [];
  const announcements = mockDashboardData?.announcements || [];
  const aiChatHistory = mockDashboardData?.aiChatHistory || [];

  return (
    <div className={styles.dashboardContainer}>
      {/* Sidebar Navigation */}
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <BookOpen size={24} color="#6366f1" />
          <div>
            <h1>Tuition Portal</h1>
            <span>Teacher Panel</span>
          </div>
        </div>

        <ul className={styles.navList}>
          {/* Dashboard Tab */}
          <li 
            className={`${styles.navItem} ${activeTab === 'dashboard' ? styles.navItemActive : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </li>

          {/* Students Tab */}
          <li 
            className={`${styles.navItem} ${activeTab === 'students' ? styles.navItemActive : ''}`}
            onClick={() => setActiveTab('students')}
          >
            <Users size={18} />
            <span>Students</span>
          </li>

          <li className={styles.navItem}><CalendarCheck size={18} /><span>Attendance</span></li>
          <li className={styles.navItem}><CreditCard size={18} /><span>Fees</span></li>
          <li className={styles.navItem}><Receipt size={18} /><span>Receipts</span></li>
          <li className={styles.navItem}><LineChart size={18} /><span>Tests & Performance</span></li>
          <li className={styles.navItem}><Layers size={18} /><span>Batches</span></li>
          <li className={styles.navItem}><BookOpen size={18} /><span>Study Material</span></li>
          <li className={styles.navItem}><Megaphone size={18} /><span>Announcements</span></li>
          <li className={styles.navItem}><MessageSquare size={18} /><span>Chat</span></li>
          <li className={styles.navItem}><FileText size={18} /><span>Reports</span></li>
          <li className={styles.navItem}><Bot size={18} /><span>AI Assistant</span></li>
        </ul>

        <div className={styles.sidebarDivider} />

        <ul className={styles.navList}>
          <li className={styles.navItem}><Settings size={18} /><span>Settings</span></li>
          <li className={styles.navItem}><User size={18} /><span>Profile</span></li>
          <li className={styles.navItem}><LogOut size={18} /><span>Logout</span></li>
        </ul>
      </aside>

      {/* Main Content Area */}
      <div className={styles.mainWrapper}>
        {/* Top Header */}
        <header className={styles.topHeader}>
          <div className={styles.welcomeText}>
            Welcome back, <span className={styles.userName}>{teacher.name} 👋</span>
          </div>

          <div className={styles.headerActions}>
            <Bell size={20} color="#64748b" style={{ cursor: 'pointer' }} />
            <div className={styles.profileBadge}>
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" 
                alt="Teacher Avatar" 
                className={styles.avatar} 
              />
              <div className={styles.profileInfo}>
                <p>{teacher.name}</p>
                <span>{teacher.role}</span>
              </div>
              <ChevronDown size={16} color="#64748b" />
            </div>
          </div>
        </header>

        {/* Dynamic Main Body based on selected Tab */}
        {activeTab === 'students' ? (
          <main className={styles.dashboardBody}>
            <div style={{ width: '100%' }}>
              <StudentsSearch />
            </div>
          </main>
        ) : (
          <main className={styles.dashboardBody}>
            {/* Left Main Column */}
            <div className={styles.leftColumn}>
              {/* Title Bar */}
              <div className={styles.titleBar}>
                <div>
                  <h2>Dashboard</h2>
                  <p>Overview of your classes and activities</p>
                </div>
                <div className={styles.actionGroup}>
                  <button className={styles.datePickerBtn}>
                    <Calendar size={16} />
                    <span>8 July 2025</span>
                    <ChevronDown size={14} />
                  </button>
                  <button className={styles.quickActionBtn}>
                    <Plus size={16} />
                    <span>Quick Action</span>
                    <ChevronDown size={14} />
                  </button>
                </div>
              </div>

              {/* Metric Overview Cards */}
              <div className={styles.metricsGrid}>
                <div className={styles.metricCard}>
                  <div className={`${styles.iconBox} ${styles.purpleIcon}`}><Users size={20} /></div>
                  <div className={styles.metricInfo}>
                    <span>Total Students</span>
                    <h3>{metrics.totalStudents}</h3>
                    <span className={`${styles.growthTag} ${styles.positive}`}>↑ {metrics.totalStudentsGrowth} this month</span>
                  </div>
                </div>

                <div className={styles.metricCard}>
                  <div className={`${styles.iconBox} ${styles.greenIcon}`}><CalendarCheck size={20} /></div>
                  <div className={styles.metricInfo}>
                    <span>Today's Attendance</span>
                    <h3>{metrics.todayAttendance}%</h3>
                    <span className={`${styles.growthTag} ${styles.positive}`}>↑ {metrics.attendanceVsYesterday}% vs yesterday</span>
                  </div>
                </div>

                <div className={styles.metricCard}>
                  <div className={`${styles.iconBox} ${styles.orangeIcon}`}><CreditCard size={20} /></div>
                  <div className={styles.metricInfo}>
                    <span>Pending Fees</span>
                    <h3>₹ {metrics.pendingFees?.toLocaleString()}</h3>
                    <span className={`${styles.growthTag} ${styles.warning}`}>{metrics.pendingCount} Students</span>
                  </div>
                </div>

                <div className={styles.metricCard}>
                  <div className={`${styles.iconBox} ${styles.blueIcon}`}><Receipt size={20} /></div>
                  <div className={styles.metricInfo}>
                    <span>Fees Collected (July)</span>
                    <h3>₹ {metrics.feesCollectedMonth?.toLocaleString()}</h3>
                    <span className={`${styles.growthTag} ${styles.positive}`}>↑ {metrics.feesGrowthVsLastMonth}% vs last month</span>
                  </div>
                </div>
              </div>

              {/* Attendance & Fee Graphs Placeholders */}
              <div className={styles.cardsGrid}>
                <div className={styles.card}>
                  <div className={styles.cardHeader}>
                    <h4>Attendance Overview <span style={{ fontSize: '12px', color: '#94a3b8' }}>(This Month)</span></h4>
                  </div>
                  <div style={{ height: '140px', backgroundColor: '#f8fafc', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: '13px' }}>
                    [ Attendance Line Chart Placeholder ]
                  </div>
                </div>

                <div className={styles.card}>
                  <div className={styles.cardHeader}>
                    <h4>Fee Collection Overview</h4>
                  </div>
                  <div style={{ height: '140px', backgroundColor: '#f8fafc', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: '13px' }}>
                    [ Fee Donut Chart Placeholder ]
                  </div>
                </div>
              </div>

              {/* Recent Payments & Upcoming Tests */}
              <div className={styles.cardsGrid}>
                {/* Recent Fee Payments */}
                <div className={styles.card}>
                  <div className={styles.cardHeader}>
                    <h4>Recent Fee Payments</h4>
                    <a href="#view-all" className={styles.viewAllLink}>View All</a>
                  </div>
                  <div className={styles.paymentList}>
                    {recentPayments && recentPayments.length > 0 ? (
                      recentPayments.map((item) => (
                        <div key={item.id} className={styles.paymentItem}>
                          <div className={styles.studentMeta}>
                            <div className={styles.studentAvatar} />
                            <div>
                              <p style={{ margin: 0, fontSize: '13px', fontWeight: '600' }}>{item.name}</p>
                              <span style={{ fontSize: '11px', color: '#64748b' }}>{item.class}</span>
                            </div>
                          </div>
                          <div style={{ textAlign: 'right' }}>
                            <p style={{ margin: 0, fontSize: '13px', fontWeight: '600' }}>{item.amount}</p>
                            <span style={{ fontSize: '11px', color: '#94a3b8' }}>{item.type}</span>
                          </div>
                          <span className={styles.statusBadge}>{item.status}</span>
                        </div>
                      ))
                    ) : (
                      <p style={{ fontSize: '12px', color: '#94a3b8' }}>No recent payments available.</p>
                    )}
                  </div>
                </div>

                {/* Upcoming Tests */}
                <div className={styles.card}>
                  <div className={styles.cardHeader}>
                    <h4>Upcoming Tests</h4>
                    <a href="#view-all" className={styles.viewAllLink}>View All</a>
                  </div>
                  <div className={styles.testList}>
                    {upcomingTests && upcomingTests.length > 0 ? (
                      upcomingTests.map((test) => (
                        <div key={test.id} className={styles.testItem}>
                          <div className={styles.testDateBadge}>
                            <span>{test.date}</span>
                            {test.month}
                          </div>
                          <div>
                            <p style={{ margin: 0, fontSize: '13px', fontWeight: '600' }}>{test.title}</p>
                            <span style={{ fontSize: '11px', color: '#64748b' }}>{test.class} • {test.day}, {test.time}</span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p style={{ fontSize: '12px', color: '#94a3b8' }}>No upcoming tests scheduled.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (AI Assistant & Announcements) */}
            <div className={styles.rightColumn}>
              {/* AI Assistant Chat Widget */}
              <div className={styles.aiWidget}>
                <div className={styles.aiHeader}>
                  <div className={styles.aiTitle}>
                    <Bot size={18} color="#4f46e5" />
                    <span>AI Assistant</span>
                    <span className={styles.betaBadge}>Beta</span>
                  </div>
                </div>
                <div className={styles.chatMessages}>
                  {aiChatHistory && aiChatHistory.length > 0 ? (
                    aiChatHistory.map((msg, index) => (
                      <div 
                        key={index} 
                        className={`${styles.chatBubble} ${msg.sender === 'user' ? styles.userBubble : styles.botBubble}`}
                      >
                        {msg.text}
                      </div>
                    ))
                  ) : (
                    <p style={{ fontSize: '12px', color: '#94a3b8', textAlign: 'center' }}>Start a conversation...</p>
                  )}
                </div>
                <div className={styles.chatInputBox}>
                  <input type="text" placeholder="Ask anything..." />
                  <Send size={16} color="#4f46e5" style={{ cursor: 'pointer' }} />
                </div>
              </div>

              {/* Announcements Section */}
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <h4>Announcements</h4>
                  <a href="#view-all" className={styles.viewAllLink}>View All</a>
                </div>
                <div className={styles.announcementList}>
                  {announcements && announcements.length > 0 ? (
                    announcements.map((item) => (
                      <div key={item.id} style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
                        <p style={{ margin: 0, fontSize: '13px', fontWeight: '500' }}>{item.title}</p>
                        <span style={{ fontSize: '11px', color: '#94a3b8' }}>{item.date}</span>
                      </div>
                    ))
                  ) : (
                    <p style={{ fontSize: '12px', color: '#94a3b8' }}>No announcements.</p>
                  )}
                </div>
              </div>
            </div>
          </main>
        )}
      </div>
    </div>
  );
};

export default Dashboard;