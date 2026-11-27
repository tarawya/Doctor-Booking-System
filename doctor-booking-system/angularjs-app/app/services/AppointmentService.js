/**
 * AngularJS AppointmentService
 * Handles asynchronous appointment listing, slot conflict detection,
 * booking creation, dynamic rescheduling, and cancellation.
 */
(function () {
  'use strict';

  angular.module('doctorBookingApp').service('AppointmentService', AppointmentService);

  AppointmentService.$inject = ['$q', '$timeout', 'DataService'];

  function AppointmentService($q, $timeout, DataService) {
    this.getUpcomingDates = function () {
      return DataService.getUpcomingDates(5);
    };

    this.getAppointments = function () {
      var deferred = $q.defer();

      $timeout(function () {
        var list = DataService.readAppointments().sort(function (a, b) {
          return a.date.localeCompare(b.date);
        });
        deferred.resolve(list);
      }, 160);

      return deferred.promise;
    };

    this.getAvailableSlots = function (doctorId, date) {
      var deferred = $q.defer();

      $timeout(function () {
        var doctor = DataService.getDoctorsRaw().find(function (doc) {
          return doc.id === doctorId;
        });

        if (!doctor) {
          deferred.reject('Physician not found.');
          return;
        }

        var appointments = DataService.readAppointments();
        var bookedMap = {};
        appointments.forEach(function (apt) {
          if (apt.doctorId === doctorId && apt.date === date && apt.status === 'Confirmed') {
            bookedMap[apt.timeSlot] = true;
          }
        });

        var slots = doctor.dailySlots.map(function (time) {
          return {
            time: time,
            isBooked: Boolean(bookedMap[time]),
          };
        });

        deferred.resolve(slots);
      }, 130);

      return deferred.promise;
    };

    this.bookAppointment = function (payload) {
      var deferred = $q.defer();

      $timeout(function () {
        var doctor = DataService.getDoctorsRaw().find(function (doc) {
          return doc.id === payload.doctorId;
        });

        if (!doctor) {
          deferred.reject('Selected physician is unavailable.');
          return;
        }

        var existing = DataService.readAppointments();
        var conflict = existing.some(function (apt) {
          return (
            apt.doctorId === payload.doctorId &&
            apt.date === payload.date &&
            apt.timeSlot === payload.timeSlot &&
            apt.status === 'Confirmed'
          );
        });

        if (conflict) {
          deferred.reject(
            'The ' +
              payload.timeSlot +
              ' slot on ' +
              payload.date +
              ' is already occupied. Please select another available slot.'
          );
          return;
        }

        var newBooking = {
          id: 'APT-' + Math.floor(2100 + Math.random() * 7800),
          doctorId: doctor.id,
          doctorName: doctor.name,
          specialization: doctor.specialization,
          clinicLocation: doctor.clinicLocation,
          consultationFee: doctor.consultationFee,
          patientName: payload.patientName.trim(),
          patientEmail: payload.patientEmail.trim(),
          patientPhone: payload.patientPhone.trim(),
          date: payload.date,
          timeSlot: payload.timeSlot,
          reason: (payload.reason || '').trim() || 'General specialist consultation',
          status: 'Confirmed',
          createdAt: new Date().toISOString(),
        };

        var updatedList = [newBooking].concat(existing);
        DataService.writeAppointments(updatedList);
        deferred.resolve(newBooking);
      }, 220);

      return deferred.promise;
    };

    this.cancelAppointment = function (appointmentId) {
      var deferred = $q.defer();

      $timeout(function () {
        var existing = DataService.readAppointments();
        var updatedItem = null;

        var nextList = existing.map(function (apt) {
          if (apt.id === appointmentId) {
            updatedItem = angular.extend({}, apt, { status: 'Cancelled' });
            return updatedItem;
          }
          return apt;
        });

        if (!updatedItem) {
          deferred.reject('Appointment not found.');
          return;
        }

        DataService.writeAppointments(nextList);
        deferred.resolve(updatedItem);
      }, 180);

      return deferred.promise;
    };

    this.rescheduleAppointment = function (appointmentId, newDate, newTimeSlot) {
      var deferred = $q.defer();

      $timeout(function () {
        var existing = DataService.readAppointments();
        var target = existing.find(function (apt) {
          return apt.id === appointmentId;
        });

        if (!target) {
          deferred.reject('Appointment not found.');
          return;
        }

        var conflict = existing.some(function (apt) {
          return (
            apt.id !== appointmentId &&
            apt.doctorId === target.doctorId &&
            apt.date === newDate &&
            apt.timeSlot === newTimeSlot &&
            apt.status === 'Confirmed'
          );
        });

        if (conflict) {
          deferred.reject('That slot is already occupied. Please select another open time.');
          return;
        }

        var updatedItem = null;
        var nextList = existing.map(function (apt) {
          if (apt.id === appointmentId) {
            updatedItem = angular.extend({}, apt, {
              date: newDate,
              timeSlot: newTimeSlot,
              status: 'Confirmed',
            });
            return updatedItem;
          }
          return apt;
        });

        DataService.writeAppointments(nextList);
        deferred.resolve(updatedItem);
      }, 180);

      return deferred.promise;
    };
  }
})();
