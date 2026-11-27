/**
 * Reusable AngularJS Directive: <time-slot-selector>
 * Demonstrates isolated scope bindings ('=', '&') to pass slot state and click callbacks.
 */
(function () {
  'use strict';

  angular.module('doctorBookingApp').directive('timeSlotSelector', timeSlotSelector);

  function timeSlotSelector() {
    return {
      restrict: 'E',
      scope: {
        slots: '=',
        selectedSlot: '=',
        loading: '=',
        onSelect: '&',
      },
      templateUrl: 'app/views/templates/time-slot-selector.html',
      link: function (scope) {
        scope.chooseSlot = function (slot) {
          if (slot.isBooked) return;
          scope.onSelect({ slotTime: slot.time });
        };
      },
    };
  }
})();
