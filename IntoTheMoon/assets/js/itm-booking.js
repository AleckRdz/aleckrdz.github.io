(function () {
  'use strict';

  /*
   * Configuración de integración con el motor de reservas MDR de CORE.
   * Cambia baseUrl por la URL pública real del módulo (por ejemplo,
   * https://core.intothemoon.mx/mdr/e/into-the-moon) al desplegar.
   * También puede sobrescribirse con data-booking-url en #modalReservar.
   */
  window.ITM_BOOKING_CONFIG = window.ITM_BOOKING_CONFIG || {
    baseUrl: 'https://pmt.zurapp.xyz/mdr/e/pmt',
  };

  var MONTHS = {
    Enero: '01', Febrero: '02', Marzo: '03', Abril: '04', Mayo: '05', Junio: '06',
    Julio: '07', Agosto: '08', Septiembre: '09', Octubre: '10', Noviembre: '11', Diciembre: '12',
    Ene: '01', Feb: '02', Mar: '03', Abr: '04', May: '05', Jun: '06',
    Jul: '07', Ago: '08', Sep: '09', Oct: '10', Nov: '11', Dic: '12',
  };

  function formatDateToIso(dateString) {
    if (!dateString) return '';
    var match = String(dateString).match(/(\S+)\s+(\d{1,2})\s+(\S+)\s+(\d{4})/);
    if (!match) return '';
    var month = MONTHS[match[3]];
    if (!month) return '';
    return match[4] + '-' + month + '-' + String(match[2]).padStart(2, '0');
  }

  function parseGuestCount(input) {
    if (!input) return null;
    var parsed = parseInt(input.value, 10);
    return !isNaN(parsed) && parsed >= 0 ? parsed : null;
  }

  function buildBookingUrl(params) {
    var modal = document.getElementById('modalReservar');
    var base = (modal && modal.dataset.bookingUrl) || window.ITM_BOOKING_CONFIG.baseUrl;
    var url = new URL(base, window.location.href);

    if (params) {
      if (params.checkIn) url.searchParams.set('check_in', params.checkIn);
      if (params.checkOut) url.searchParams.set('check_out', params.checkOut);
      if (params.adults !== null && params.adults !== undefined) url.searchParams.set('adults', String(params.adults));
      if (params.children !== null && params.children !== undefined) url.searchParams.set('children', String(params.children));
    }

    return url.toString();
  }

  function openBookingModal(params) {
    var modalEl = document.getElementById('modalReservar');
    if (!modalEl) return;

    var iframe = modalEl.querySelector('iframe');
    if (iframe) {
      iframe.src = buildBookingUrl(params || {});
    }

    if (window.bootstrap && window.bootstrap.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(modalEl).show();
    } else {
      modalEl.classList.add('show');
      modalEl.style.display = 'block';
    }
  }

  function readFormParams(form) {
    var dateInput = form.querySelector('[id^="txtCheckDate"]');
    var adultsInput = form.querySelector('[id^="txtCheckAdults"]');
    var childrenInput = form.querySelector('[id^="txtCheckChildren"]');

    var checkIn = '';
    var checkOut = '';
    if (dateInput && dateInput.value) {
      var parts = dateInput.value.split(' - ');
      checkIn = formatDateToIso(parts[0]);
      if (parts.length > 1) checkOut = formatDateToIso(parts[1]);
    }

    return {
      checkIn: checkIn,
      checkOut: checkOut,
      adults: parseGuestCount(adultsInput),
      children: parseGuestCount(childrenInput),
    };
  }

  document.addEventListener('click', function (event) {
    var trigger = event.target.closest('[data-booking-open]');
    if (!trigger) return;
    event.preventDefault();
    openBookingModal({});
  });

  document.addEventListener('submit', function (event) {
    var form = event.target.closest('form[data-booking-form]');
    if (!form) return;
    event.preventDefault();
    openBookingModal(readFormParams(form));
  });

  document.addEventListener('DOMContentLoaded', function () {
    var modalEl = document.getElementById('modalReservar');
    if (!modalEl) return;

    modalEl.addEventListener('hidden.bs.modal', function () {
      var iframe = modalEl.querySelector('iframe');
      if (iframe) iframe.removeAttribute('src');
    });
  });

  window.itmOpenBookingModal = openBookingModal;
})();
