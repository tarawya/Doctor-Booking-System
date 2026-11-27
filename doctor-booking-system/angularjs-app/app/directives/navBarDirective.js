/**
 * Reusable AngularJS Directive: <care-navbar>
 * Demonstrates templateUrl, $location active route highlighting, and mobile drawer toggle.
 */
(function () {
  'use strict';

  angular.module('doctorBookingApp').directive('careNavbar', careNavbar);

  careNavbar.$inject = ['$location'];

  function careNavbar($location) {
    return {
      restrict: 'E',
      templateUrl: 'app/views/templates/navbar.html',
      link: function (scope) {
        scope.mobileMenuOpen = false;

        scope.isActive = function (pathPrefix) {
          var current = $location.path() || '/';
          if (pathPrefix === '/') {
            return current === '/';
          }
          return current.indexOf(pathPrefix) === 0;
        };

        scope.toggleMenu = function () {
          scope.mobileMenuOpen = !scope.mobileMenuOpen;
        };

        scope.closeMenu = function () {
          scope.mobileMenuOpen = false;
        };
      },
    };
  }
})();
