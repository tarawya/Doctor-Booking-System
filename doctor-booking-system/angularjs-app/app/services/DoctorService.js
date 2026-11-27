/**
 * AngularJS DoctorService
 * Demonstrates AngularJS Dependency Injection ($q, $timeout, DataService)
 * to simulate asynchronous REST endpoints for physicians.
 */
(function () {
  'use strict';

  angular.module('doctorBookingApp').service('DoctorService', DoctorService);

  DoctorService.$inject = ['$q', '$timeout', 'DataService'];

  function DoctorService($q, $timeout, DataService) {
    this.getDepartments = function () {
      return DataService.getDepartments();
    };

    this.getDoctors = function (filters) {
      var deferred = $q.defer();
      var search = ((filters && filters.search) || '').trim().toLowerCase();
      var department = (filters && filters.department) || 'All Departments';

      $timeout(function () {
        var list = DataService.getDoctorsRaw().filter(function (doc) {
          var matchesDept =
            department === 'All Departments' || doc.department === department;
          var matchesSearch =
            !search ||
            doc.name.toLowerCase().indexOf(search) !== -1 ||
            doc.specialization.toLowerCase().indexOf(search) !== -1 ||
            doc.department.toLowerCase().indexOf(search) !== -1;

          return matchesDept && matchesSearch;
        });
        deferred.resolve(list);
      }, 180);

      return deferred.promise;
    };

    this.getDoctorById = function (doctorId) {
      var deferred = $q.defer();

      $timeout(function () {
        var found = DataService.getDoctorsRaw().find(function (doc) {
          return doc.id === doctorId;
        });

        if (!found) {
          deferred.reject('Requested physician could not be found.');
          return;
        }

        found.availableDates = DataService.getUpcomingDates(5);
        deferred.resolve(found);
      }, 140);

      return deferred.promise;
    };
  }
})();
