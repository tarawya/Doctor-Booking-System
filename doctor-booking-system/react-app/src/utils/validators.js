/**
 * Form Validation Utilities
 * Validates patient contact fields and booking selection before API submission.
 */

export function validateAppointmentForm(values) {
  const errors = {};

  if (!values.patientName || values.patientName.trim().length < 2) {
    errors.patientName = 'Please enter the patient full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.patientEmail || !emailPattern.test(values.patientEmail.trim())) {
    errors.patientEmail = 'Please enter a valid email address.';
  }

  const cleanedPhone = (values.patientPhone || '').replace(/[\s\-().+]/g, '');
  if (!cleanedPhone || cleanedPhone.length < 7 || !/^\d+$/.test(cleanedPhone)) {
    errors.patientPhone = 'Please enter a valid phone number (at least 7 digits).';
  }

  if (!values.doctorId) {
    errors.doctorId = 'Please select a physician.';
  }

  if (!values.date) {
    errors.date = 'Please choose an appointment date.';
  }

  if (!values.timeSlot) {
    errors.timeSlot = 'Please select an available time slot.';
  }

  return errors;
}
