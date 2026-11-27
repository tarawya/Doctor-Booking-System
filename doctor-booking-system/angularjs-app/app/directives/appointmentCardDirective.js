/**
 * Reusable AngularJS Directive: <appointment-card>
 * Displays booking status, inline reschedule controls, and cancel action.
 */
(function () {
  'use strict';

  angular
    .module('doctorBookingApp')
    .directive('appointmentCard', appointmentCard);

  appointmentCard.$inject = ['AppointmentService'];

  function appointmentCard(AppointmentService) {
    return {
      restrict: 'E',
      scope: {
        appointment: '=',
        onCancel: '&',
        onReschedule: '&',
      },
      templateUrl: 'app/views/templates/appointment-card.html',
      link: function (scope) {
        scope.editing = false;
        scope.busy = false;
        scope.updateError = '';
        scope.upcomingDates = AppointmentService.getUpcomingDates();
        scope.nextDate = scope.appointment.date;
        scope.nextTimeSlot = scope.appointment.timeSlot;
        scope.availableSlots = [];

        scope.openReschedule = function () {
          scope.editing = true;
          scope.updateError = '';
          scope.nextDate = scope.appointment.date;
          scope.nextTimeSlot = scope.appointment.timeSlot;
          scope.loadSlotsForDate(scope.nextDate);
        };

        scope.loadSlotsForDate = function (dateVal) {
          AppointmentService.getAvailableSlots(scope.appointment.doctorId, dateVal).then(
            function (slots) {
              scope.availableSlots = slots.filter(function (s) {
                return (
                  !s.isBooked ||
                  (dateVal === scope.appointment.date &&
                    s.time === scope.appointment.timeSlot)
                );
              });
            }
          );
        };

        scope.saveReschedule = function () {
          if (!scope.nextDate || !scope.nextTimeSlot) {
            scope.updateError = 'Please choose a new date and open time slot.';
            return;
          }
          scope.busy = true;
          scope.updateError = '';
          scope
            .onReschedule({
              id: scope.appointment.id,
              newDate: scope.nextDate,
              newTimeSlot: scope.nextTimeSlot,
            })
            .then(
              function () {
                scope.editing = false;
              },
              function (err) {
                scope.updateError = err || 'Could not reschedule visit.';
              }
            )
            .finally(function () {
              scope.busy = false;
            });
        };

        scope.triggerCancel = function () {
          scope.busy = true;
          scope
            .onCancel({ id: scope.appointment.id })
            .finally(function () {
              scope.busy = false;
            });
        };
      },
    };
  }
})();
