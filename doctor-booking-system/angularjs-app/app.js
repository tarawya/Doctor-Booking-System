(function () {
  'use strict';

  angular
    .module('doctorBookingApp', ['ngRoute'])
    .config(['$routeProvider', '$locationProvider', configureRoutes])
    .filter('inrCurrency', inrCurrencyFilter);

  function configureRoutes($routeProvider, $locationProvider) {
    $locationProvider.hashPrefix('!');

    $routeProvider
      .when('/', {
        templateUrl: 'app/views/home.html',
        controller: 'HomeController',
        controllerAs: 'vm',
      })
      .when('/doctors', {
        templateUrl: 'app/views/doctors.html',
        controller: 'DoctorsController',
        controllerAs: 'vm',
      })
      .when('/doctors/:id', {
        templateUrl: 'app/views/doctor-details.html',
        controller: 'DoctorDetailsController',
        controllerAs: 'vm',
      })
      .when('/book', {
        templateUrl: 'app/views/book-appointment.html',
        controller: 'BookingController',
        controllerAs: 'vm',
      })
      .when('/book/:doctorId', {
        templateUrl: 'app/views/book-appointment.html',
        controller: 'BookingController',
        controllerAs: 'vm',
      })
      .when('/appointments', {
        templateUrl: 'app/views/my-appointments.html',
        controller: 'AppointmentsController',
        controllerAs: 'vm',
      })
      .otherwise({
        redirectTo: '/',
      });
  }

  function inrCurrencyFilter() {
    var formatter = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    });
    return function (amount) {
      var num = Number(amount);
      if (isNaN(num)) return '₹0';
      return formatter.format(num);
    };
  }
})();
