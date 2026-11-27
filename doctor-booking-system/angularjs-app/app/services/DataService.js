/**
 * AngularJS DataService
 * Centralizes clinical physician records, dynamic calendar dates,
 * and localStorage persistence for patient appointments.
 */
(function () {
  'use strict';

  angular.module('doctorBookingApp').service('DataService', DataService);

  function DataService() {
    var STORAGE_KEY = 'carebridge_appointments_v1';

    var departments = [
      'All Departments',
      'Cardiology',
      'Neurology',
      'Pediatrics',
      'Orthopedics',
      'Dermatology',
      'Internal Medicine',
    ];

    var doctors = [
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
        image: 'assets/images/doctor_elena_vance_1795781650077.jpg',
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
        image: 'assets/images/doctor_marcus_thorne_1795781649421.jpg',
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
        image: 'assets/images/doctor_priya_nair_1795781650380.jpg',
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
        image: 'assets/images/doctor_david_kim_1795781650194.jpg',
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
        image: 'assets/images/doctor_sophia_laurent_1795781650199.jpg',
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

    this.getDepartments = function () {
      return angular.copy(departments);
    };

    this.getDoctorsRaw = function () {
      return angular.copy(doctors);
    };

    this.getUpcomingDates = function (daysCount) {
      var count = daysCount || 5;
      var results = [];
      var base = new Date();
      var offset = 1;

      while (results.length < count) {
        var d = new Date(base);
        d.setDate(base.getDate() + offset);
        offset += 1;

        if (d.getDay() === 0) continue;

        var yyyy = d.getFullYear();
        var mm = String(d.getMonth() + 1).padStart(2, '0');
        var dd = String(d.getDate()).padStart(2, '0');
        var iso = yyyy + '-' + mm + '-' + dd;

        results.push({
          iso: iso,
          label: d.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
          }),
        });
      }
      return results;
    };

    this.readAppointments = function () {
      try {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) {
          var dates = this.getUpcomingDates(5);
          var seeded = [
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
              date: dates[0].iso,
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
              date: dates[1].iso,
              timeSlot: '09:30 AM',
              reason: 'School sports wellness clearance.',
              status: 'Confirmed',
              createdAt: new Date().toISOString(),
            },
          ];
          localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
          return seeded;
        }
        var parsed = JSON.parse(raw);
        if (!angular.isArray(parsed)) return [];
        var feeMap = {};
        doctors.forEach(function (d) {
          feeMap[d.id] = d.consultationFee;
        });
        var migrated = false;
        var normalized = parsed.map(function (apt) {
          var catalogFee = feeMap[apt.doctorId];
          if (catalogFee && Number(apt.consultationFee) < 300) {
            migrated = true;
            return angular.extend({}, apt, { consultationFee: catalogFee });
          }
          return apt;
        });
        if (migrated) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
        }
        return normalized;
      } catch (e) {
        return [];
      }
    };

    this.writeAppointments = function (list) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    };
  }
})();
