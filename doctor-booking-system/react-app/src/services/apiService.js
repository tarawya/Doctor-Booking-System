import { getUpcomingDates } from '../utils/dateUtils';

/**
 * Mock REST API Service with localStorage Persistence
 * Simulates asynchronous HTTP requests (latency, error responses, JSON payloads)
 * so the React UI exercises real loading, error, and success states.
 */

const STORAGE_KEY = 'carebridge_appointments_v1';
const NETWORK_DELAY_MS = 220;

export const DEPARTMENTS = [
  'All Departments',
  'Cardiology',
  'Neurology',
  'Pediatrics',
  'Orthopedics',
  'Dermatology',
  'Internal Medicine',
];

const DOCTORS_CATALOG = [
  {
    id: 'doc-101',
    name: 'Dr. Sarah Johnson',
    credentials: 'MD, FACC',
    specialization: 'Cardiology',
    department: 'Cardiology',
    experienceYears: 14,
    rating: 4.9,
    reviewCount: 184,
    consultationFee: 1200,
    clinicLocation: 'East Wing · Suite 310',
    languages: ['English', 'Spanish'],
    education: 'Johns Hopkins University School of Medicine',
    residency: 'Massachusetts General Hospital — Cardiovascular Disease',
    bio: 'Board-certified clinical cardiologist specializing in preventive heart care, arrhythmia diagnostics, hypertension management, and non-invasive echocardiography.',
    image: '/assets/images/doctor_elena_vance_1795781650077.jpg',
    initials: 'SJ',
    featured: true,
    dailySlots: ['09:00 AM', '09:45 AM', '10:30 AM', '11:30 AM', '02:00 PM', '03:15 PM', '04:00 PM'],
  },
  {
    id: 'doc-102',
    name: 'Dr. Marcus Sterling',
    credentials: 'MD, PhD',
    specialization: 'Neurology',
    department: 'Neurology',
    experienceYears: 17,
    rating: 4.8,
    reviewCount: 142,
    consultationFee: 1500,
    clinicLocation: 'North Pavilion · Suite 402',
    languages: ['English', 'German'],
    education: 'Stanford University School of Medicine',
    residency: 'UCSF Medical Center — Clinical Neurology',
    bio: 'Consultant neurologist focusing on migraine therapeutics, peripheral neuropathy, sleep-related neurological disorders, and cognitive wellness assessments.',
    image: '/assets/images/doctor_marcus_thorne_1795781649421.jpg',
    initials: 'MS',
    featured: true,
    dailySlots: ['09:15 AM', '10:00 AM', '11:00 AM', '01:30 PM', '02:30 PM', '03:45 PM'],
  },
  {
    id: 'doc-103',
    name: 'Dr. Priya Sharma',
    credentials: 'MD, FAAP',
    specialization: 'Pediatrics',
    department: 'Pediatrics',
    experienceYears: 11,
    rating: 4.9,
    reviewCount: 236,
    consultationFee: 900,
    clinicLocation: 'Family Care Center · Suite 108',
    languages: ['English', 'Hindi'],
    education: 'University of Pennsylvania Perelman School of Medicine',
    residency: 'Children’s Hospital of Philadelphia (CHOP)',
    bio: 'Dedicated pediatrician providing developmental screenings, childhood immunizations, adolescent preventive medicine, and acute respiratory care.',
    image: '/assets/images/doctor_priya_nair_1795781650380.jpg',
    initials: 'PS',
    featured: true,
    dailySlots: ['08:30 AM', '09:30 AM', '10:15 AM', '11:15 AM', '01:45 PM', '02:45 PM', '04:15 PM'],
  },
  {
    id: 'doc-104',
    name: 'Dr. Kenji Tanaka',
    credentials: 'MD, FAAOS',
    specialization: 'Orthopedics',
    department: 'Orthopedics',
    experienceYears: 15,
    rating: 4.8,
    reviewCount: 169,
    consultationFee: 1400,
    clinicLocation: 'Surgical Annex · Suite 220',
    languages: ['English', 'Japanese'],
    education: 'Columbia University Vagelos College of Physicians',
    residency: 'Hospital for Special Surgery — Orthopedic Surgery',
    bio: 'Sports medicine and joint preservation specialist treating rotator cuff injuries, ACL rehabilitation, osteoarthritis, and minimally invasive joint procedures.',
    image: '/assets/images/doctor_david_kim_1795781650194.jpg',
    initials: 'KT',
    featured: false,
    dailySlots: ['09:00 AM', '10:30 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:30 PM'],
  },
  {
    id: 'doc-105',
    name: 'Dr. Claire Bennett',
    credentials: 'MD, FAAD',
    specialization: 'Dermatology',
    department: 'Dermatology',
    experienceYears: 10,
    rating: 4.9,
    reviewCount: 198,
    consultationFee: 1100,
    clinicLocation: 'West Atrium · Suite 214',
    languages: ['English', 'French'],
    education: 'Harvard Medical School',
    residency: 'NYU Langone Health — Dermatology',
    bio: 'Medical and surgical dermatologist focused on full-body skin screenings, eczema and psoriasis management, acne therapy, and dermatopathology.',
    image: '/assets/images/doctor_sophia_laurent_1795781650199.jpg',
    initials: 'CB',
    featured: false,
    dailySlots: ['09:00 AM', '09:45 AM', '11:00 AM', '01:15 PM', '02:30 PM', '03:30 PM'],
  },
  {
    id: 'doc-106',
    name: 'Dr. Samuel Okafor',
    credentials: 'MD, FACP',
    specialization: 'Internal Medicine',
    department: 'Internal Medicine',
    experienceYears: 19,
    rating: 4.7,
    reviewCount: 211,
    consultationFee: 800,
    clinicLocation: 'Main Clinic · Suite 104',
    languages: ['English'],
    education: 'Yale School of Medicine',
    residency: 'Brigham and Women’s Hospital — Internal Medicine',
    bio: 'Primary care internist managing chronic metabolic conditions, annual executive physicals, thyroid health, and coordinated multi-specialty referrals.',
    image: '',
    initials: 'SO',
    featured: false,
    dailySlots: ['08:45 AM', '09:30 AM', '10:45 AM', '01:00 PM', '02:15 PM', '03:45 PM'],
  },
];

function wait(ms = NETWORK_DELAY_MS) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getSeedAppointments() {
  const upcoming = getUpcomingDates(5);
  const firstDate = upcoming[0]?.iso || '2026-12-01';
  const secondDate = upcoming[1]?.iso || '2026-12-02';

  return [
    {
      id: 'APT-2041',
      doctorId: 'doc-101',
      doctorName: 'Dr. Sarah Johnson',
      specialization: 'Cardiology',
      clinicLocation: 'East Wing · Suite 310',
      consultationFee: 1200,
      patientName: 'Jordan Ellis',
      patientEmail: 'jordan.ellis@example.com',
      patientPhone: '+91 98201 44321',
      date: firstDate,
      timeSlot: '10:30 AM',
      reason: 'Annual preventive cardiac checkup and ECG review.',
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'APT-2042',
      doctorId: 'doc-103',
      doctorName: 'Dr. Priya Sharma',
      specialization: 'Pediatrics',
      clinicLocation: 'Family Care Center · Suite 108',
      consultationFee: 900,
      patientName: 'Maya Ellis',
      patientEmail: 'jordan.ellis@example.com',
      patientPhone: '+91 98201 44321',
      date: secondDate,
      timeSlot: '09:30 AM',
      reason: 'School sports wellness clearance.',
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    },
  ];
}

function readAppointmentsStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = getSeedAppointments();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Sync doctor consultation fees to INR if legacy USD amounts exist in stored records
    const feeMap = new Map(DOCTORS_CATALOG.map((d) => [d.id, d.consultationFee]));
    let migrated = false;
    const normalized = parsed.map((apt) => {
      const catalogFee = feeMap.get(apt.doctorId);
      if (catalogFee && Number(apt.consultationFee) < 300) {
        migrated = true;
        return { ...apt, consultationFee: catalogFee };
      }
      return apt;
    });
    if (migrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    }
    return normalized;
  } catch {
    return getSeedAppointments();
  }
}

function writeAppointmentsStore(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

/**
 * GET /api/doctors
 */
export async function fetchDoctors({ search = '', department = 'All Departments' } = {}) {
  await wait();
  const normalizedQuery = search.trim().toLowerCase();

  return DOCTORS_CATALOG.filter((doc) => {
    const matchesDepartment =
      !department || department === 'All Departments' || doc.department === department;

    const matchesQuery =
      !normalizedQuery ||
      doc.name.toLowerCase().includes(normalizedQuery) ||
      doc.specialization.toLowerCase().includes(normalizedQuery) ||
      doc.department.toLowerCase().includes(normalizedQuery);

    return matchesDepartment && matchesQuery;
  });
}

/**
 * GET /api/doctors/:id
 */
export async function fetchDoctorById(doctorId) {
  await wait(160);
  const doctor = DOCTORS_CATALOG.find((item) => item.id === doctorId);
  if (!doctor) {
    throw new Error('Requested physician profile could not be found.');
  }
  return {
    ...doctor,
    availableDates: getUpcomingDates(5),
  };
}

/**
 * GET /api/doctors/:id/slots?date=YYYY-MM-DD
 * Checks localStorage appointments so occupied slots cannot be double-booked.
 */
export async function fetchAvailableSlots(doctorId, date) {
  await wait(140);
  const doctor = DOCTORS_CATALOG.find((item) => item.id === doctorId);
  if (!doctor) {
    throw new Error('Physician not found while loading schedule slots.');
  }

  const appointments = readAppointmentsStore();
  const occupiedTimes = new Set(
    appointments
      .filter(
        (apt) =>
          apt.doctorId === doctorId &&
          apt.date === date &&
          apt.status === 'Confirmed'
      )
      .map((apt) => apt.timeSlot)
  );

  return doctor.dailySlots.map((time) => ({
    time,
    isBooked: occupiedTimes.has(time),
  }));
}

/**
 * GET /api/appointments
 */
export async function fetchAppointments() {
  await wait(180);
  const appointments = readAppointmentsStore();
  return [...appointments].sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * POST /api/appointments
 */
export async function createAppointment(payload) {
  await wait(260);
  const doctor = DOCTORS_CATALOG.find((item) => item.id === payload.doctorId);
  if (!doctor) {
    throw new Error('Selected doctor is unavailable.');
  }

  const existing = readAppointmentsStore();
  const hasConflict = existing.some(
    (apt) =>
      apt.doctorId === payload.doctorId &&
      apt.date === payload.date &&
      apt.timeSlot === payload.timeSlot &&
      apt.status === 'Confirmed'
  );

  if (hasConflict) {
    throw new Error(
      `The ${payload.timeSlot} slot on ${payload.date} with ${doctor.name} was just booked. Please select another time.`
    );
  }

  const newAppointment = {
    id: `APT-${Math.floor(2100 + Math.random() * 7800)}`,
    doctorId: doctor.id,
    doctorName: doctor.name,
    specialization: doctor.specialization,
    clinicLocation: doctor.clinicLocation,
    consultationFee: doctor.consultationFee,
    patientName: payload.patientName.trim(),
    patientEmail: payload.patientEmail.trim(),
    patientPhone: payload.patientPhone.trim(),
    date: payload.date,
    timeSlot: payload.timeSlot,
    reason: (payload.reason || '').trim() || 'General specialist consultation',
    status: 'Confirmed',
    createdAt: new Date().toISOString(),
  };

  const updatedList = [newAppointment, ...existing];
  writeAppointmentsStore(updatedList);
  return newAppointment;
}

/**
 * PATCH /api/appointments/:id/cancel
 */
export async function cancelAppointment(appointmentId) {
  await wait(200);
  const existing = readAppointmentsStore();
  const targetIndex = existing.findIndex((apt) => apt.id === appointmentId);

  if (targetIndex === -1) {
    throw new Error('Appointment record not found.');
  }

  const updated = {
    ...existing[targetIndex],
    status: 'Cancelled',
  };

  const nextList = [...existing];
  nextList[targetIndex] = updated;
  writeAppointmentsStore(nextList);
  return updated;
}

/**
 * PATCH /api/appointments/:id/reschedule
 */
export async function rescheduleAppointment(appointmentId, newDate, newTimeSlot) {
  await wait(220);
  const existing = readAppointmentsStore();
  const targetIndex = existing.findIndex((apt) => apt.id === appointmentId);

  if (targetIndex === -1) {
    throw new Error('Appointment record not found.');
  }

  const target = existing[targetIndex];
  const hasConflict = existing.some(
    (apt) =>
      apt.id !== appointmentId &&
      apt.doctorId === target.doctorId &&
      apt.date === newDate &&
      apt.timeSlot === newTimeSlot &&
      apt.status === 'Confirmed'
  );

  if (hasConflict) {
    throw new Error('That slot is already occupied. Please choose another available time.');
  }

  const updated = {
    ...target,
    date: newDate,
    timeSlot: newTimeSlot,
    status: 'Confirmed',
  };

  const nextList = [...existing];
  nextList[targetIndex] = updated;
  writeAppointmentsStore(nextList);
  return updated;
}
