/**
 * AngularJS DoctorsController
 * Manages live two-way search binding (ng-model) and department filtering.
 */
(function () {
  'use strict';

  angular.module('doctorBookingApp').controller('DoctorsController', DoctorsController);

  DoctorsController.$inject = ['$routeParams', '$location', 'DoctorService'];

  function DoctorsController($routeParams, $location, DoctorService) {
    var vm = this;

    vm.departments = DoctorService.getDepartments();
    vm.searchQuery = $routeParams.q || '';
    vm.selectedDepartment = $routeParams.department || 'All Departments';
    vm.doctors = [];
    vm.loading = true;
    vm.error = '';

    vm.applyFilters = function () {
      vm.loading = true;
      vm.error = '';
      DoctorService.getDoctors({
        search: vm.searchQuery,
        department: vm.selectedDepartment,
      }).then(
        function (list) {
          vm.doctors = list;
          vm.loading = false;
        },
        function (err) {
          vm.error = err || 'Unable to load doctors.';
          vm.loading = false;
        }
      );
    };

    vm.selectDepartment = function (dept) {
      vm.selectedDepartment = dept;
      vm.applyFilters();
    };

    vm.resetFilters = function () {
      vm.searchQuery = '';
      vm.selectedDepartment = 'All Departments';
      $location.search({});
      vm.applyFilters();
    };

    vm.applyFilters();
  }
})();
