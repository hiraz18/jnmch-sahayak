// Mock data for the JNMCH Sahayak platform (demo mode without Supabase)

export type UserRole =
  | "patient"
  | "doctor"
  | "nurse"
  | "pharmacy"
  | "admin"

export type Severity = "emergency" | "high" | "normal"

export type AMURole = "student" | "staff" | "family" | "none"

export interface Patient {
  id: string
  name: string
  age: number
  phone: string
  isVip: boolean
  amuRole: AMURole
  enrollmentNo?: string
  staffNo?: string
}

export interface Token {
  id: string
  tokenNumber: string
  patientId: string
  patientName: string
  department: string
  doctor: string
  severity: Severity
  isVip: boolean
  status: "waiting" | "in-progress" | "completed" | "cancelled"
  position: number
  createdAt: string
  estimatedWait: number
}

export interface EmergencyToken {
  id: string
  tokenNumber: string
  symptoms: string[]
  severity: Severity
  status: "active" | "resolved"
  createdAt: string
}

export interface Prescription {
  id: string
  patientId: string
  patientName: string
  doctorName: string
  medicines: { name: string; dosage: string; duration: string }[]
  notes: string
  status: "pending" | "ready" | "dispensed"
  createdAt: string
}

export interface MedicalReport {
  id: string
  patientId: string
  patientName: string
  type: string
  doctorName: string
  status: "pending" | "completed"
  createdAt: string
  fileUrl?: string
}

export interface Visit {
  id: string
  patientId: string
  doctorName: string
  department: string
  diagnosis: string
  date: string
  notes: string
}

export interface AuditLog {
  id: string
  action: string
  user: string
  role: string
  timestamp: string
  details: string
}

// --- Mock Data ---

export const mockPatients: Patient[] = [
  { id: "p1", name: "Rahul Sharma", age: 32, phone: "+91 98765 43210", isVip: false, amuRole: "none" },
  { id: "p2", name: "Ayesha Khan", age: 28, phone: "+91 98765 43211", isVip: true, amuRole: "student", enrollmentNo: "GH-2024-001" },
  { id: "p3", name: "Dr. Vikram Singh", age: 45, phone: "+91 98765 43212", isVip: true, amuRole: "staff", staffNo: "AMU-STAFF-042" },
  { id: "p4", name: "Fatima Begum", age: 60, phone: "+91 98765 43213", isVip: true, amuRole: "family" },
  { id: "p5", name: "Amit Patel", age: 50, phone: "+91 98765 43214", isVip: false, amuRole: "none" },
  { id: "p6", name: "Nadia Hussain", age: 35, phone: "+91 98765 43215", isVip: true, amuRole: "student", enrollmentNo: "GH-2024-015" },
  { id: "p7", name: "Rajesh Kumar", age: 42, phone: "+91 98765 43216", isVip: false, amuRole: "none" },
  { id: "p8", name: "Sana Mirza", age: 22, phone: "+91 98765 43217", isVip: true, amuRole: "student", enrollmentNo: "GH-2024-032" },
]

export const mockTokens: Token[] = [
  { id: "t1", tokenNumber: "OPD-001", patientId: "p1", patientName: "Rahul Sharma", department: "General Medicine", doctor: "Dr. Anwar", severity: "normal", isVip: false, status: "in-progress", position: 1, createdAt: "2026-02-07T08:00:00Z", estimatedWait: 0 },
  { id: "t2", tokenNumber: "OPD-002", patientId: "p2", patientName: "Ayesha Khan", department: "General Medicine", doctor: "Dr. Anwar", severity: "high", isVip: true, status: "waiting", position: 2, createdAt: "2026-02-07T08:05:00Z", estimatedWait: 10 },
  { id: "t3", tokenNumber: "OPD-003", patientId: "p5", patientName: "Amit Patel", department: "General Medicine", doctor: "Dr. Anwar", severity: "emergency", isVip: false, status: "waiting", position: 3, createdAt: "2026-02-07T08:10:00Z", estimatedWait: 5 },
  { id: "t4", tokenNumber: "OPD-004", patientId: "p3", patientName: "Dr. Vikram Singh", department: "Cardiology", doctor: "Dr. Mehra", severity: "high", isVip: true, status: "waiting", position: 1, createdAt: "2026-02-07T08:15:00Z", estimatedWait: 15 },
  { id: "t5", tokenNumber: "OPD-005", patientId: "p7", patientName: "Rajesh Kumar", department: "Cardiology", doctor: "Dr. Mehra", severity: "normal", isVip: false, status: "waiting", position: 2, createdAt: "2026-02-07T08:20:00Z", estimatedWait: 25 },
  { id: "t6", tokenNumber: "OPD-006", patientId: "p4", patientName: "Fatima Begum", department: "Orthopedics", doctor: "Dr. Gupta", severity: "high", isVip: true, status: "waiting", position: 1, createdAt: "2026-02-07T08:25:00Z", estimatedWait: 20 },
]

export const mockEmergencyTokens: EmergencyToken[] = [
  { id: "e1", tokenNumber: "EMR-001", symptoms: ["Chest Pain", "Shortness of Breath"], severity: "emergency", status: "active", createdAt: "2026-02-07T07:45:00Z" },
  { id: "e2", tokenNumber: "EMR-002", symptoms: ["High Fever", "Severe Headache"], severity: "high", status: "active", createdAt: "2026-02-07T07:55:00Z" },
]

export const mockPrescriptions: Prescription[] = [
  { id: "rx1", patientId: "p1", patientName: "Rahul Sharma", doctorName: "Dr. Anwar", medicines: [{ name: "Paracetamol 500mg", dosage: "1 tablet", duration: "3 days" }, { name: "Cetirizine 10mg", dosage: "1 tablet at night", duration: "5 days" }], notes: "Viral fever. Rest and hydration recommended.", status: "ready", createdAt: "2026-02-07T09:00:00Z" },
  { id: "rx2", patientId: "p2", patientName: "Ayesha Khan", doctorName: "Dr. Anwar", medicines: [{ name: "Amoxicillin 250mg", dosage: "1 capsule twice daily", duration: "7 days" }, { name: "Ibuprofen 400mg", dosage: "1 tablet as needed", duration: "5 days" }], notes: "Throat infection. Follow up in 1 week.", status: "pending", createdAt: "2026-02-07T09:30:00Z" },
  { id: "rx3", patientId: "p5", patientName: "Amit Patel", doctorName: "Dr. Mehra", medicines: [{ name: "Amlodipine 5mg", dosage: "1 tablet daily", duration: "30 days" }, { name: "Aspirin 75mg", dosage: "1 tablet daily", duration: "30 days" }], notes: "Hypertension management. Regular BP monitoring required.", status: "dispensed", createdAt: "2026-02-06T14:00:00Z" },
]

export const mockReports: MedicalReport[] = [
  { id: "r1", patientId: "p1", patientName: "Rahul Sharma", type: "Blood Test - CBC", doctorName: "Dr. Anwar", status: "completed", createdAt: "2026-02-06T10:00:00Z" },
  { id: "r2", patientId: "p2", patientName: "Ayesha Khan", type: "X-Ray Chest", doctorName: "Dr. Anwar", status: "pending", createdAt: "2026-02-07T10:00:00Z" },
  { id: "r3", patientId: "p5", patientName: "Amit Patel", type: "ECG", doctorName: "Dr. Mehra", status: "completed", createdAt: "2026-02-05T11:00:00Z" },
  { id: "r4", patientId: "p3", patientName: "Dr. Vikram Singh", type: "Blood Sugar Fasting", doctorName: "Dr. Mehra", status: "completed", createdAt: "2026-02-04T09:00:00Z" },
]

export const mockVisits: Visit[] = [
  { id: "v1", patientId: "p1", doctorName: "Dr. Anwar", department: "General Medicine", diagnosis: "Viral Fever", date: "2026-02-07", notes: "Prescribed paracetamol and rest." },
  { id: "v2", patientId: "p1", doctorName: "Dr. Gupta", department: "Orthopedics", diagnosis: "Minor Sprain", date: "2026-01-15", notes: "Ice pack and compression bandage." },
  { id: "v3", patientId: "p2", doctorName: "Dr. Anwar", department: "General Medicine", diagnosis: "Throat Infection", date: "2026-02-07", notes: "Antibiotics prescribed." },
  { id: "v4", patientId: "p5", doctorName: "Dr. Mehra", department: "Cardiology", diagnosis: "Hypertension", date: "2026-02-06", notes: "Started on BP medication." },
]

export const mockAuditLogs: AuditLog[] = [
  { id: "a1", action: "LOGIN", user: "Dr. Anwar", role: "doctor", timestamp: "2026-02-07T07:30:00Z", details: "Logged in from OPD terminal" },
  { id: "a2", action: "TOKEN_CREATED", user: "System", role: "system", timestamp: "2026-02-07T08:00:00Z", details: "OPD-001 created for Rahul Sharma" },
  { id: "a3", action: "EMERGENCY_ENTRY", user: "System", role: "system", timestamp: "2026-02-07T07:45:00Z", details: "EMR-001 created - Chest Pain" },
  { id: "a4", action: "PRESCRIPTION_CREATED", user: "Dr. Anwar", role: "doctor", timestamp: "2026-02-07T09:00:00Z", details: "Prescription for Rahul Sharma" },
  { id: "a5", action: "REPORT_UPLOADED", user: "Dr. Anwar", role: "doctor", timestamp: "2026-02-06T10:00:00Z", details: "CBC report for Rahul Sharma" },
  { id: "a6", action: "MEDICINE_DISPENSED", user: "Pharmacist Zubair", role: "pharmacy", timestamp: "2026-02-06T14:30:00Z", details: "Dispensed medicines for Amit Patel" },
  { id: "a7", action: "VIP_VERIFIED", user: "System", role: "system", timestamp: "2026-02-07T08:04:00Z", details: "AMU Student Ayesha Khan verified" },
  { id: "a8", action: "QUEUE_REORDER", user: "System", role: "system", timestamp: "2026-02-07T08:11:00Z", details: "Queue reordered - Emergency patient prioritized" },
]

export const departments = [
  "General Medicine",
  "Cardiology",
  "Orthopedics",
  "ENT",
  "Ophthalmology",
  "Dermatology",
  "Pediatrics",
  "Gynecology",
  "Surgery",
  "Neurology",
]

export const symptoms = [
  { name: "Chest Pain", severity: "emergency" as Severity },
  { name: "Shortness of Breath", severity: "emergency" as Severity },
  { name: "Loss of Consciousness", severity: "emergency" as Severity },
  { name: "Severe Bleeding", severity: "emergency" as Severity },
  { name: "High Fever (>103F)", severity: "high" as Severity },
  { name: "Severe Headache", severity: "high" as Severity },
  { name: "Persistent Vomiting", severity: "high" as Severity },
  { name: "Fracture / Bone Injury", severity: "high" as Severity },
  { name: "Mild Fever", severity: "normal" as Severity },
  { name: "Cold / Cough", severity: "normal" as Severity },
  { name: "Body Pain", severity: "normal" as Severity },
  { name: "Skin Rash", severity: "normal" as Severity },
  { name: "Eye Irritation", severity: "normal" as Severity },
  { name: "Ear Pain", severity: "normal" as Severity },
]

// Sort queue by severity first, then VIP within same severity, then wait time
export function sortQueue(tokens: Token[]): Token[] {
  const severityOrder: Record<Severity, number> = { emergency: 0, high: 1, normal: 2 }
  return [...tokens].sort((a, b) => {
    if (severityOrder[a.severity] !== severityOrder[b.severity]) {
      return severityOrder[a.severity] - severityOrder[b.severity]
    }
    if (a.isVip !== b.isVip) return a.isVip ? -1 : 1
    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  })
}

export function triageSeverity(selectedSymptoms: string[]): Severity {
  const selected = symptoms.filter((s) => selectedSymptoms.includes(s.name))
  if (selected.some((s) => s.severity === "emergency")) return "emergency"
  if (selected.some((s) => s.severity === "high")) return "high"
  return "normal"
}
