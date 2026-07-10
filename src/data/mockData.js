// Centralized mock data. Replace each export with a real API call
// (e.g. `fetch('/api/students')`) backed by your PostgreSQL schema.

export const staff = [
  { id: 'STF-101', name: 'Ravi Kumar', role: 'Super Admin', dept: 'Administration', email: 'ravi.kumar@vipetechno.edu', phone: '+91 90000 10001', salary: 85000, leaves: 2, avatarColor: '#1e3a8a', status: 'Active' },
  { id: 'STF-102', name: 'Sunitha Reddy', role: 'Admin', dept: 'Administration', email: 'sunitha.reddy@vipetechno.edu', phone: '+91 90000 10002', salary: 55000, leaves: 1, avatarColor: '#7f9bdc', status: 'Active' },
  { id: 'STF-103', name: 'Anil Prasad', role: 'Teacher', dept: 'Mathematics', email: 'anil.prasad@vipetechno.edu', phone: '+91 90000 10003', salary: 42000, leaves: 3, avatarColor: '#d4af37', status: 'Active' },
  { id: 'STF-104', name: 'Divya Nair', role: 'Teacher', dept: 'Physics', email: 'divya.nair@vipetechno.edu', phone: '+91 90000 10004', salary: 44000, leaves: 0, avatarColor: '#2f4bb0', status: 'Active' },
  { id: 'STF-105', name: 'Kiran Rao', role: 'Counselor', dept: 'Admissions', email: 'kiran.rao@vipetechno.edu', phone: '+91 90000 10005', salary: 38000, leaves: 4, avatarColor: '#b6912a', status: 'Active' },
  { id: 'STF-106', name: 'Meera Iyer', role: 'Accountant', dept: 'Finance', email: 'meera.iyer@vipetechno.edu', phone: '+91 90000 10006', salary: 40000, leaves: 1, avatarColor: '#14265c', status: 'Active' },
  { id: 'STF-107', name: 'Student Demo', role: 'Student', dept: 'Batch B-12', email: 'student.demo@vipetechno.edu', phone: '+91 90000 10007', salary: 0, leaves: 0, avatarColor: '#1e3a8a', status: 'Active' },
  { id: 'STF-108', name: 'Parent Demo', role: 'Parent', dept: 'Guardian', email: 'parent.demo@vipetechno.edu', phone: '+91 90000 10008', salary: 0, leaves: 0, avatarColor: '#d4af37', status: 'Active' }
]

export const courses = [
  { id: 'C-01', name: 'IIT-JEE Foundation', duration: '2 Years', batches: 4, students: 128, fee: 85000 },
  { id: 'C-02', name: 'NEET Intensive', duration: '2 Years', batches: 3, students: 96, fee: 92000 },
  { id: 'C-03', name: 'CBSE Class X Excellence', duration: '1 Year', batches: 5, students: 150, fee: 45000 },
  { id: 'C-04', name: 'Spoken English & Soft Skills', duration: '6 Months', batches: 2, students: 54, fee: 18000 }
]

export const batches = [
  { id: 'B-01', name: 'JEE-A Morning', course: 'IIT-JEE Foundation', teacher: 'Anil Prasad', time: '7:00 AM - 9:00 AM', room: 'Hall 1', students: 34 },
  { id: 'B-02', name: 'JEE-B Evening', course: 'IIT-JEE Foundation', teacher: 'Divya Nair', time: '4:00 PM - 6:00 PM', room: 'Hall 2', students: 30 },
  { id: 'B-03', name: 'NEET-A Morning', course: 'NEET Intensive', teacher: 'Divya Nair', time: '6:00 AM - 8:00 AM', room: 'Hall 3', students: 32 },
  { id: 'B-12', name: 'CBSE-X Batch 12', course: 'CBSE Class X Excellence', teacher: 'Anil Prasad', time: '5:00 PM - 7:00 PM', room: 'Hall 4', students: 28 }
]

export const students = [
  { id: 'ADM-2026-0142', name: 'Sai Teja Varma', photo: 'ST', batch: 'JEE-A Morning', course: 'IIT-JEE Foundation', phone: '+91 98480 11142', parent: 'Ramesh Varma', feeStatus: 'Paid', dues: 0, attendance: 96, status: 'Active', gender: 'M' },
  { id: 'ADM-2026-0143', name: 'Lakshmi Priya', photo: 'LP', batch: 'NEET-A Morning', course: 'NEET Intensive', phone: '+91 98480 11143', parent: 'Suresh Babu', feeStatus: 'Pending', dues: 15000, attendance: 91, status: 'Active', gender: 'F' },
  { id: 'ADM-2026-0144', name: 'Arjun Reddy', photo: 'AR', batch: 'JEE-B Evening', course: 'IIT-JEE Foundation', phone: '+91 98480 11144', parent: 'Vijay Reddy', feeStatus: 'Overdue', dues: 22000, attendance: 78, status: 'Active', gender: 'M' },
  { id: 'ADM-2026-0145', name: 'Sneha Reddy', photo: 'SR', batch: 'CBSE-X Batch 12', course: 'CBSE Class X Excellence', phone: '+91 98480 11145', parent: 'Krishna Reddy', feeStatus: 'Paid', dues: 0, attendance: 99, status: 'Active', gender: 'F' },
  { id: 'ADM-2026-0146', name: 'Mohammed Faizan', photo: 'MF', batch: 'NEET-A Morning', course: 'NEET Intensive', phone: '+91 98480 11146', parent: 'Abdul Kareem', feeStatus: 'Paid', dues: 0, attendance: 88, status: 'Active', gender: 'M' },
  { id: 'ADM-2026-0147', name: 'Harika Chowdary', photo: 'HC', batch: 'JEE-A Morning', course: 'IIT-JEE Foundation', phone: '+91 98480 11147', parent: 'Nagesh Chowdary', feeStatus: 'Pending', dues: 8000, attendance: 93, status: 'Active', gender: 'F' },
  { id: 'ADM-2025-0098', name: 'Rahul Sharma', photo: 'RS', batch: 'JEE-B Evening', course: 'IIT-JEE Foundation', phone: '+91 98480 11098', parent: 'Deepak Sharma', feeStatus: 'Paid', dues: 0, attendance: 85, status: 'Alumni', gender: 'M' },
  { id: 'ADM-2026-0148', name: 'Ayesha Fathima', photo: 'AF', batch: 'CBSE-X Batch 12', course: 'CBSE Class X Excellence', phone: '+91 98480 11148', parent: 'Yousuf Ali', feeStatus: 'Overdue', dues: 12500, attendance: 74, status: 'Active', gender: 'F' }
]

export const leads = [
  { id: 'LD-3301', name: 'Kavya Mohan', phone: '+91 99887 76601', course: 'NEET Intensive', source: 'Website', stage: 'Demo Scheduled', nextFollowUp: '2026-07-10', counselor: 'Kiran Rao' },
  { id: 'LD-3302', name: 'Vikram Singh', phone: '+91 99887 76602', course: 'IIT-JEE Foundation', source: 'Walk-in', stage: 'Follow-up', nextFollowUp: '2026-07-11', counselor: 'Kiran Rao' },
  { id: 'LD-3303', name: 'Nikitha Rao', phone: '+91 99887 76603', course: 'CBSE Class X Excellence', source: 'Referral', stage: 'New Inquiry', nextFollowUp: '2026-07-12', counselor: 'Kiran Rao' },
  { id: 'LD-3304', name: 'Farhan Ahmed', phone: '+91 99887 76604', course: 'Spoken English & Soft Skills', source: 'Instagram', stage: 'Converted', nextFollowUp: '-', counselor: 'Kiran Rao' },
  { id: 'LD-3305', name: 'Pranathi Gowda', phone: '+91 99887 76605', course: 'NEET Intensive', source: 'Website', stage: 'Follow-up', nextFollowUp: '2026-07-09', counselor: 'Kiran Rao' }
]

export const feeRecords = [
  { id: 'RCPT-8841', student: 'Sai Teja Varma', admissionNo: 'ADM-2026-0142', amount: 25000, mode: 'Razorpay (UPI)', date: '2026-07-01', status: 'Paid' },
  { id: 'RCPT-8842', student: 'Lakshmi Priya', admissionNo: 'ADM-2026-0143', amount: 20000, mode: 'Cash', date: '2026-06-28', status: 'Paid' },
  { id: 'RCPT-8843', student: 'Arjun Reddy', admissionNo: 'ADM-2026-0144', amount: 15000, mode: '-', date: '-', status: 'Overdue' },
  { id: 'RCPT-8844', student: 'Sneha Reddy', admissionNo: 'ADM-2026-0145', amount: 30000, mode: 'Razorpay (Card)', date: '2026-07-03', status: 'Paid' },
  { id: 'RCPT-8845', student: 'Harika Chowdary', admissionNo: 'ADM-2026-0147', amount: 8000, mode: '-', date: '-', status: 'Pending' }
]

export const revenueByMonth = [
  { month: 'Feb', revenue: 620000, expenses: 340000 },
  { month: 'Mar', revenue: 710000, expenses: 355000 },
  { month: 'Apr', revenue: 685000, expenses: 360000 },
  { month: 'May', revenue: 802000, expenses: 372000 },
  { month: 'Jun', revenue: 915000, expenses: 388000 },
  { month: 'Jul', revenue: 980000, expenses: 401000 }
]

export const attendanceTrend = [
  { day: 'Mon', present: 94 },
  { day: 'Tue', present: 91 },
  { day: 'Wed', present: 96 },
  { day: 'Thu', present: 89 },
  { day: 'Fri', present: 93 },
  { day: 'Sat', present: 97 }
]

export const courseDistribution = [
  { name: 'IIT-JEE Foundation', value: 128, color: '#1e3a8a' },
  { name: 'NEET Intensive', value: 96, color: '#d4af37' },
  { name: 'CBSE Class X', value: 150, color: '#2f4bb0' },
  { name: 'Spoken English', value: 54, color: '#7f9bdc' }
]

export const announcements = [
  { id: 1, title: 'Republic Day Holiday Notice', body: 'Academy remains closed on Jan 26. Classes resume as per regular timetable.', date: '2026-07-05', audience: 'All' },
  { id: 2, title: 'NEET Mock Test - Batch NEET-A', body: 'Mock test scheduled this Saturday, 9:00 AM in Hall 3. Carry admit card.', date: '2026-07-07', audience: 'Students' },
  { id: 3, title: 'Parent-Teacher Meeting', body: 'PTM for Class X batches on 15th July, 10:00 AM onwards.', date: '2026-07-08', audience: 'Parents' }
]

export const tasks = [
  { id: 1, title: 'Follow up with 5 pending leads', owner: 'Kiran Rao', due: 'Today', done: false },
  { id: 2, title: 'Send fee reminder - Batch JEE-B', owner: 'Meera Iyer', due: 'Today', done: false },
  { id: 3, title: 'Upload NEET-A mock test marks', owner: 'Divya Nair', due: 'Tomorrow', done: false },
  { id: 4, title: 'Prepare monthly attendance report', owner: 'Sunitha Reddy', due: 'Tomorrow', done: true },
  { id: 5, title: 'Renew biometric device AMC', owner: 'Ravi Kumar', due: 'This Week', done: false }
]

export const upcomingExams = [
  { id: 'EX-01', name: 'JEE Grand Test 4', batch: 'JEE-A / JEE-B', date: '2026-07-12', type: 'Full Syllabus' },
  { id: 'EX-02', name: 'NEET Biology Unit Test', batch: 'NEET-A', date: '2026-07-14', type: 'Unit Test' },
  { id: 'EX-03', name: 'CBSE-X Half Yearly', batch: 'CBSE-X Batch 12', date: '2026-07-20', type: 'Term Exam' }
]

export const homework = [
  { id: 'HW-01', subject: 'Physics', batch: 'JEE-A Morning', title: 'Rotational Dynamics — Problem Set 4', due: '2026-07-11', teacher: 'Divya Nair' },
  { id: 'HW-02', subject: 'Mathematics', batch: 'CBSE-X Batch 12', title: 'Quadratic Equations Worksheet', due: '2026-07-10', teacher: 'Anil Prasad' },
  { id: 'HW-03', subject: 'Botany', batch: 'NEET-A Morning', title: 'Plant Kingdom Revision Notes', due: '2026-07-12', teacher: 'Divya Nair' }
]

export const studyMaterials = [
  { id: 'SM-01', title: 'Organic Chemistry — Reaction Map', subject: 'Chemistry', course: 'NEET Intensive', type: 'PDF' },
  { id: 'SM-02', title: 'Coordinate Geometry Formula Sheet', subject: 'Mathematics', course: 'IIT-JEE Foundation', type: 'PDF' },
  { id: 'SM-03', title: 'CBSE-X Science Lab Manual', subject: 'Science', course: 'CBSE Class X Excellence', type: 'PDF' }
]

export const examResults = [
  { exam: 'JEE Grand Test 3', subject: 'Physics', marks: 78, total: 100, rank: 6 },
  { exam: 'JEE Grand Test 3', subject: 'Chemistry', marks: 82, total: 100, rank: 4 },
  { exam: 'JEE Grand Test 3', subject: 'Mathematics', marks: 91, total: 100, rank: 2 }
]

export const messagesLog = [
  { id: 1, channel: 'SMS', audience: 'All Parents — Batch JEE-A', content: 'Fee due reminder for July installment.', sentAt: '2026-07-08 09:00', status: 'Delivered' },
  { id: 2, channel: 'WhatsApp', audience: 'NEET-A Students', content: 'Mock test on Saturday at 9 AM, Hall 3.', sentAt: '2026-07-07 17:30', status: 'Delivered' },
  { id: 3, channel: 'Email', audience: 'All Staff', content: 'Monthly performance review scheduled Friday.', sentAt: '2026-07-06 11:15', status: 'Delivered' },
  { id: 4, channel: 'Push', audience: 'All Students', content: 'New study material uploaded: Organic Chemistry.', sentAt: '2026-07-05 14:00', status: 'Delivered' }
]

export const branches = [
  { id: 'BR-01', name: 'VIP eTechno Academy — Kukatpally (HQ)', city: 'Hyderabad', students: 412, staff: 28 },
  { id: 'BR-02', name: 'VIP eTechno Academy — Dilsukhnagar', city: 'Hyderabad', students: 186, staff: 14 },
  { id: 'BR-03', name: 'VIP eTechno Academy — Vijayawada', city: 'Vijayawada', students: 154, staff: 11 }
]

export const auditLogs = [
  { id: 1, user: 'Ravi Kumar', action: 'Updated fee structure for NEET Intensive', time: '2026-07-09 08:12' },
  { id: 2, user: 'Meera Iyer', action: 'Generated receipt RCPT-8844', time: '2026-07-08 16:40' },
  { id: 3, user: 'Kiran Rao', action: 'Converted lead LD-3304 to admission', time: '2026-07-08 12:05' },
  { id: 4, user: 'Sunitha Reddy', action: 'Marked attendance for CBSE-X Batch 12', time: '2026-07-08 09:20' }
]
