/**
 * AngularJS AppointmentsController
 * Displays patient bookings, handles status filters, cancellation, and rescheduling.
 */
(function () {
  'use strict';

  angular
    .module('doctorBookingApp')
    .controller('AppointmentsController', AppointmentsController);

  AppointmentsController.$inject = ['AppointmentService'];

  function AppointmentsController(AppointmentService) {
    var vm = this;

    vm.appointments = [];
    vm.loading = true;
    vm.statusFilter = 'All';
    vm.filterTabs = ['All', 'Confirmed', 'Cancelled'];
    vm.feedback = '';

    vm.setFilter = function (status) {
      vm.statusFilter = status;
    };

    vm.getFilteredAppointments = function () {
      if (vm.statusFilter === 'All') {
        return vm.appointments;
      }
      return vm.appointments.filter(function (apt) {
        return apt.status === vm.statusFilter;
      });
    };

    vm.countByStatus = function (status) {
      if (status === 'All') return vm.appointments.length;
      return vm.appointments.filter(function (a) {
        return a.status === status;
      }).length;
    };

    vm.getTotalScheduledFees = function () {
      return vm.appointments
        .filter(function (a) {
          return a.status === 'Confirmed';
        })
        .reduce(function (sum, a) {
          return sum + (Number(a.consultationFee) || 0);
        }, 0);
    };

    vm.cancelAppointment = function (id) {
      return AppointmentService.cancelAppointment(id).then(function () {
        vm.feedback =
          'Appointment ' + id + ' has been cancelled and its time slot is now open.';
        return loadAppointments();
      });
    };

    vm.rescheduleAppointment = function (id, newDate, newTimeSlot) {
      return AppointmentService.rescheduleAppointment(id, newDate, newTimeSlot).then(
        function () {
          vm.feedback =
            'Appointment ' + id + ' was rescheduled to ' + newDate + ' at ' + newTimeSlot + '.';
          return loadAppointments();
        }
      );
    };

    vm.dismissFeedback = function () {
      vm.feedback = '';
    };

    function loadAppointments() {
      vm.loading = true;
      return AppointmentService.getAppointments().then(function (list) {
        vm.appointments = list;
        vm.loading = false;
      });
    }

    loadAppointments();
  }
})();
