/**
 * AngularJS DoctorDetailsController
 * Loads individual doctor profile and dynamic date/time slot availability.
 */
(function () {
  'use strict';

  angular
    .module('doctorBookingApp')
    .controller('DoctorDetailsController', DoctorDetailsController);

  DoctorDetailsController.$inject = [
    '$routeParams',
    '$location',
    'DoctorService',
    'AppointmentService',
  ];

  function DoctorDetailsController($routeParams, $location, DoctorService, AppointmentService) {
    var vm = this;

    vm.doctor = null;
    vm.loading = true;
    vm.error = '';
    vm.selectedDate = '';
    vm.selectedSlot = '';
    vm.slots = [];
    vm.slotsLoading = false;

    vm.selectDate = function (dateIso) {
      vm.selectedDate = dateIso;
      vm.selectedSlot = '';
      loadSlots();
    };

    vm.selectSlot = function (slotTime) {
      vm.selectedSlot = slotTime;
    };

    vm.proceedToBook = function () {
      if (!vm.doctor || !vm.selectedDate || !vm.selectedSlot) return;
      $location.path('/book/' + vm.doctor.id).search({
        date: vm.selectedDate,
        slot: vm.selectedSlot,
      });
    };

    function loadSlots() {
      if (!vm.doctor || !vm.selectedDate) return;
      vm.slotsLoading = true;
      AppointmentService.getAvailableSlots(vm.doctor.id, vm.selectedDate).then(function (
        slots
      ) {
        vm.slots = slots;
        vm.slotsLoading = false;
      });
    }

    DoctorService.getDoctorById($routeParams.id).then(
      function (doc) {
        vm.doctor = doc;
        vm.loading = false;
        if (doc.availableDates && doc.availableDates.length > 0) {
          vm.selectedDate = doc.availableDates[0].iso;
          loadSlots();
        }
      },
      function (err) {
        vm.error = err || 'Physician profile not found.';
        vm.loading = false;
      }
    );
  }
})();
