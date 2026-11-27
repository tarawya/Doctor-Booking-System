/**
 * AngularJS HomeController
 * Loads featured physicians, departments, and upcoming confirmed visits.
 */
(function () {
  'use strict';

  angular.module('doctorBookingApp').controller('HomeController', HomeController);

  HomeController.$inject = ['$location', 'DoctorService', 'AppointmentService'];

  function HomeController($location, DoctorService, AppointmentService) {
    var vm = this;

    vm.isEmbedded = window.location.pathname.indexOf('/angularjs-app') === 0;
    vm.searchQuery = '';
    vm.loadingDoctors = true;
    vm.loadingAppointments = true;
    vm.featuredDoctors = [];
    vm.allDoctorsCount = 6;
    vm.upcomingAppointments = [];
    vm.specializations = [
      { name: 'Cardiology', desc: 'Preventive heart care & diagnostics' },
      { name: 'Neurology', desc: 'Headache, sleep & nerve specialists' },
      { name: 'Pediatrics', desc: 'Childhood wellness & immunizations' },
      { name: 'Orthopedics', desc: 'Joint preservation & sports medicine' },
      { name: 'Dermatology', desc: 'Clinical skin screenings & care' },
      { name: 'Internal Medicine', desc: 'Primary care & metabolic health' },
    ];

    vm.submitSearch = function () {
      var trimmed = (vm.searchQuery || '').trim();
      if (trimmed) {
        $location.path('/doctors').search({ q: trimmed });
      } else {
        $location.path('/doctors').search({});
      }
    };

    vm.browseDepartment = function (deptName) {
      $location.path('/doctors').search({ department: deptName });
    };

    vm.cancelAppointment = function (id) {
      return AppointmentService.cancelAppointment(id).then(loadAppointments);
    };

    vm.rescheduleAppointment = function (id, newDate, newTimeSlot) {
      return AppointmentService.rescheduleAppointment(id, newDate, newTimeSlot).then(
        loadAppointments
      );
    };

    function loadDoctors() {
      vm.loadingDoctors = true;
      DoctorService.getDoctors({}).then(function (list) {
        vm.allDoctorsCount = list.length;
        vm.featuredDoctors = list
          .filter(function (d) {
            return d.featured;
          })
          .slice(0, 3);
        vm.loadingDoctors = false;
      });
    }

    function loadAppointments() {
      vm.loadingAppointments = true;
      AppointmentService.getAppointments().then(function (list) {
        var confirmed = list.filter(function (a) {
          return a.status === 'Confirmed';
        });
        vm.confirmedCount = confirmed.length;
        vm.totalScheduledFees = confirmed.reduce(function (sum, a) {
          return sum + (Number(a.consultationFee) || 0);
        }, 0);
        vm.upcomingAppointments = confirmed.slice(0, 2);
        vm.loadingAppointments = false;
      });
    }

    loadDoctors();
    loadAppointments();
  }
})();
