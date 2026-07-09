export const mockDashboardData = {
  teacher: {
    name: "Prof. Sandesh",
    role: "Teacher"
  },
  metrics: {
    totalStudents: 128,
    totalStudentsGrowth: 12,
    todayAttendance: 92,
    attendanceVsYesterday: 2,
    pendingFees: 24750,
    pendingCount: 23,
    feesCollectedMonth: 145800,
    feesGrowthVsLastMonth: 18
  },
  attendanceChart: {
    averageAttendance: 88,
    classesConducted: 18
  },
  feeChart: {
    total: 210550,
    collected: 145800,
    collectedPercentage: 69,
    pending: 24750,
    pendingPercentage: 12,
    partial: 39200,
    partialPercentage: 19
  },
  recentPayments: [
    { 
      id: 1, 
      name: "Rahul Sharma", 
      class: "Class 10 - A", 
      amount: "₹ 2,500", 
      type: "UPI", 
      status: "Paid", 
      note: "July Fee", 
      time: "Today, 10:15 AM" 
    },
    { 
      id: 2, 
      name: "Ananya Gupta", 
      class: "Class 9 - B", 
      amount: "₹ 2,500", 
      type: "Cash", 
      status: "Paid", 
      note: "July Fee", 
      time: "Today, 09:45 AM" 
    },
    { 
      id: 3, 
      name: "Arjun Mehta", 
      class: "Class 8 - A", 
      amount: "₹ 2,500", 
      type: "UPI", 
      status: "Paid", 
      note: "July Fee", 
      time: "Today, 09:20 AM" 
    },
    { 
      id: 4, 
      name: "Neha Verma", 
      class: "Class 10 - B", 
      amount: "₹ 2,500", 
      type: "Card", 
      status: "Paid", 
      note: "July Fee", 
      time: "Today, 08:55 AM" 
    }
  ],
  upcomingTests: [
    { 
      id: 1, 
      title: "Maths Monthly Test", 
      class: "Class 10 - A", 
      date: "10", 
      month: "JUL", 
      time: "09:00 AM", 
      day: "Thursday" 
    },
    { 
      id: 2, 
      title: "Science Weekly Test", 
      class: "Class 9 - B", 
      date: "11", 
      month: "JUL", 
      time: "09:00 AM", 
      day: "Friday" 
    },
    { 
      id: 3, 
      title: "English Mock Test", 
      class: "Class 8 - A", 
      date: "12", 
      month: "JUL", 
      time: "09:00 AM", 
      day: "Saturday" 
    }
  ],
  announcements: [
    { 
      id: 1, 
      title: "Fee reminder for July month", 
      date: "07 July 2025", 
      type: "primary" 
    },
    { 
      id: 2, 
      title: "Monthly test schedule released", 
      date: "06 July 2025", 
      type: "info" 
    },
    { 
      id: 3, 
      title: "Holiday on 13 July (Sunday)", 
      date: "05 July 2025", 
      type: "success" 
    }
  ],
  aiChatHistory: [
    { 
      sender: "user", 
      text: "Is Rahul's fee complete?", 
      time: "10:30 AM" 
    },
    { 
      sender: "bot", 
      text: "Yes, Rahul Sharma has completed the July fee. Next due date is 1 Aug 2025.", 
      time: "10:30 AM" 
    },
    { 
      sender: "user", 
      text: "What is his attendance?", 
      time: "10:31 AM" 
    },
    { 
      sender: "bot", 
      text: "Rahul Sharma's attendance this month is 82%.", 
      time: "10:31 AM" 
    }
  ]
};