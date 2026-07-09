export const initialStudentResult = {
  name: "Rohan Verma",
  contactNumber: "9876543210",
  studentId: "STU10023",
  email: "rohanverma@gmail.com",
  class: "Class 10",
  course: "Science",
  admissionDate: "15 Apr 2024",
  status: "Active",
  avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80",
  feeMonths: [
    {
      month: "May 2024",
      fees: [
        { type: "Tuition Fee", due: "5,000", paid: "5,000", status: "Paid" },
        { type: "Other Fee", due: "1,000", paid: "1,000", status: "Paid" }
      ]
    },
    {
      month: "Apr 2024",
      fees: [
        { type: "Tuition Fee", due: "5,000", paid: "5,000", status: "Paid" },
        { type: "Other Fee", due: "1,000", paid: "1,000", status: "Paid" }
      ]
    },
    {
      month: "Mar 2024",
      fees: [
        { type: "Tuition Fee", due: "5,000", paid: "0", status: "Not Paid" },
        { type: "Other Fee", due: "1,000", paid: "0", status: "Not Paid" }
      ]
    }
  ]
};