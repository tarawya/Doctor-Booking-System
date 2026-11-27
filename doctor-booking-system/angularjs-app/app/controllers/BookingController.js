/**
 * AngularJS BookingController
 * Validates patient booking form, loads live slot availability,
 * prevents double booking, and shows confirmation summary.
 */
(function () {
  'use strict';

  angular.module('doctorBookingApp').controller('BookingController', BookingController);

  BookingController.$inject = [
    '$routeParams',
    '$location',
    'DoctorService',
    'AppointmentService',
  ];

  function BookingController($routeParams, $location, DoctorService, AppointmentService) {
    var vm = this;

    vm.doctors = [];
    vm.upcomingDates = AppointmentService.getUpcomingDates();
    vm.slots = [];
    vm.slotsLoading = false;
    vm.submitting = false;
    vm.submitError = '';
    vm.validationErrors = {};
    vm.confirmedBooking = null;

    vm.form = {
      patientName: '',
      patientEmail: '',
      patientPhone: '',
      doctorId: $routeParams.doctorId || $routeParams.doctor || '',
      date: $routeParams.date || (vm.upcomingDates[0] && vm.upcomingDates[0].iso) || '',
      timeSlot: $routeParams.slot || '',
      reason: '',
    };

    vm.onDoctorOrDateChange = function () {
      vm.form.timeSlot = '';
      vm.validationErrors.timeSlot = '';
      vm.loadSlots();
    };

    vm.selectSlot = function (slotTime) {
      vm.form.timeSlot = slotTime;
      vm.validationErrors.timeSlot = '';
    };

    vm.loadSlots = function () {
      if (!vm.form.doctorId || !vm.form.date) {
        vm.slots = [];
        return;
      }
      vm.slotsLoading = true;
      AppointmentService.getAvailableSlots(vm.form.doctorId, vm.form.date).then(function (
        slots
      ) {
        vm.slots = slots;
        var matched = slots.find(function (s) {
          return s.time === vm.form.timeSlot;
        });
        if (matched && matched.isBooked) {
          vm.form.timeSlot = '';
        }
        vm.slotsLoading = false;
      });
    };

    vm.getSelectedDoctor = function () {
      return vm.doctors.find(function (d) {
        return d.id === vm.form.doctorId;
      });
    };

    vm.formatFee = function (amount) {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }).format(Number(amount) || 0);
    };

    function validateForm() {
      var errors = {};
      if (!vm.form.patientName || vm.form.patientName.trim().length < 2) {
        errors.patientName = 'Please enter the patient full name (at least 2 characters).';
      }
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!vm.form.patientEmail || !emailRegex.test(vm.form.patientEmail.trim())) {
        errors.patientEmail = 'Please enter a valid email address.';
      }
      var cleanPhone = (vm.form.patientPhone || '').replace(/[\s\-().+]/g, '');
      if (!cleanPhone || cleanPhone.length < 7 || !/^\d+$/.test(cleanPhone)) {
        errors.patientPhone = 'Please enter a valid phone number (at least 7 digits).';
      }
      if (!vm.form.doctorId) {
        errors.doctorId = 'Please choose a physician.';
      }
      if (!vm.form.date) {
        errors.date = 'Please select an appointment date.';
      }
      if (!vm.form.timeSlot) {
        errors.timeSlot = 'Please pick an available time slot.';
      }
      return errors;
    }

    vm.submitBooking = function () {
      vm.submitError = '';
      vm.validationErrors = validateForm();
      if (Object.keys(vm.validationErrors).length > 0) {
        return;
      }

      vm.submitting = true;
      AppointmentService.bookAppointment(vm.form).then(
        function (created) {
          vm.confirmedBooking = created;
          vm.submitting = false;
          vm.form.patientName = '';
          vm.form.patientEmail = '';
          vm.form.patientPhone = '';
          vm.form.timeSlot = '';
          vm.form.reason = '';
          vm.loadSlots();
        },
        function (err) {
          vm.submitError = err || 'Failed to book appointment.';
          vm.submitting = false;
          vm.loadSlots();
        }
      );
    };

    vm.closeConfirmation = function () {
      vm.confirmedBooking = null;
    };

    vm.goToAppointments = function () {
      vm.confirmedBooking = null;
      $location.path('/appointments').search({});
    };

    DoctorService.getDoctors({}).then(function (list) {
      vm.doctors = list;
      if (!vm.form.doctorId && list.length > 0) {
        vm.form.doctorId = list[0].id;
      }
      vm.loadSlots();
    });
  }
})();
