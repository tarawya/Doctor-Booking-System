/**
 * Reusable AngularJS Directive: <doctor-card>
 * Demonstrates isolated scope binding ('=') and image error fallback in AngularJS 1.x.
 */
(function () {
  'use strict';

  angular.module('doctorBookingApp').directive('doctorCard', doctorCard);

  function doctorCard() {
    return {
      restrict: 'E',
      scope: {
        doctor: '=',
      },
      templateUrl: 'app/views/templates/doctor-card.html',
      link: function (scope, element) {
        scope.imgFailed = false;
        element[0].addEventListener(
          'error',
          function (evt) {
            if (evt.target && evt.target.tagName === 'IMG') {
              scope.$applyAsync(function () {
                scope.imgFailed = true;
              });
            }
          },
          true
        );
      },
    };
  }
})();
