// ── NAV SCROLL ──────────────────────────────────────
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 80);
});

// ── CAROUSEL DOTS ───────────────────────────────────
const dots = document.querySelectorAll('.dot');
const totalSlides = 5;
let currentSlide = 0;

// sync dots with CSS animation
setInterval(() => {
  currentSlide = (currentSlide + 1) % totalSlides;
  dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}, 4400);

function goToSlide(index) {
  // restart animation by cloning the track
  const track = document.querySelector('.carousel-track');
  const clone = track.cloneNode(true);
  // offset starting position
  const pct = index * 20;
  clone.style.animation = 'none';
  clone.style.transform = `translateX(-${pct}%)`;
  track.parentNode.replaceChild(clone, track);
  currentSlide = index;
  dots.forEach((d, i) => d.classList.toggle('active', i === index));
  // restart after a tick
  requestAnimationFrame(() => {
    clone.style.animation = '';
  });
}

// ── AVAILABLE DATES/TIMES PER TOUR ───────────────────
const tourSchedules = {
  'concha-y-toro': {
    name: 'Viña Concha y Toro',
    dates: [
      { value: '2026-05-03|09:00', label: 'Sáb 3 Mayo — 09:00 hrs', spots: 8 },
      { value: '2026-05-04|10:00', label: 'Dom 4 Mayo — 10:00 hrs', spots: 5 },
      { value: '2026-05-10|09:00', label: 'Sáb 10 Mayo — 09:00 hrs', spots: 12 },
      { value: '2026-05-11|10:00', label: 'Dom 11 Mayo — 10:00 hrs', spots: 20 },
      { value: '2026-05-17|09:00', label: 'Sáb 17 Mayo — 09:00 hrs', spots: 15 },
      { value: '2026-05-24|09:00', label: 'Sáb 24 Mayo — 09:00 hrs', spots: 10 },
      { value: '2026-06-07|09:00', label: 'Sáb 7 Junio — 09:00 hrs', spots: 20 },
      { value: '2026-06-14|10:00', label: 'Dom 14 Junio — 10:00 hrs', spots: 18 }
    ]
  },
  'montes': {
    name: 'Viña Montes',
    dates: [
      { value: '2026-05-02|08:30', label: 'Vie 2 Mayo — 08:30 hrs', spots: 6 },
      { value: '2026-05-09|08:30', label: 'Vie 9 Mayo — 08:30 hrs', spots: 4 },
      { value: '2026-05-16|08:30', label: 'Vie 16 Mayo — 08:30 hrs', spots: 12 },
      { value: '2026-05-23|08:30', label: 'Vie 23 Mayo — 08:30 hrs', spots: 8 },
      { value: '2026-06-06|08:30', label: 'Vie 6 Junio — 08:30 hrs', spots: 10 },
      { value: '2026-06-13|08:30', label: 'Vie 13 Junio — 08:30 hrs', spots: 12 }
    ]
  },
  'casas-del-bosque': {
    name: 'Casas del Bosque',
    dates: [
      { value: '2026-05-03|08:00', label: 'Sáb 3 Mayo — 08:00 hrs', spots: 10 },
      { value: '2026-05-10|08:00', label: 'Sáb 10 Mayo — 08:00 hrs', spots: 7 },
      { value: '2026-05-17|08:00', label: 'Sáb 17 Mayo — 08:00 hrs', spots: 16 },
      { value: '2026-05-24|08:00', label: 'Sáb 24 Mayo — 08:00 hrs', spots: 14 },
      { value: '2026-06-07|08:00', label: 'Sáb 7 Junio — 08:00 hrs', spots: 16 },
      { value: '2026-06-21|08:00', label: 'Sáb 21 Junio — 08:00 hrs', spots: 12 }
    ]
  },
  'errazuriz': {
    name: 'Viña Errázuriz',
    dates: [
      { value: '2026-05-03|08:00', label: 'Sáb 3 Mayo — 08:00 hrs', spots: 4 },
      { value: '2026-05-10|08:00', label: 'Sáb 10 Mayo — 08:00 hrs', spots: 6 },
      { value: '2026-05-17|08:00', label: 'Sáb 17 Mayo — 08:00 hrs', spots: 10 },
      { value: '2026-06-07|08:00', label: 'Sáb 7 Junio — 08:00 hrs', spots: 8 },
      { value: '2026-06-21|08:00', label: 'Sáb 21 Junio — 08:00 hrs', spots: 10 }
    ]
  },
  'lapostolle': {
    name: 'Lapostolle · Clos Apalta',
    dates: [
      { value: '2026-05-09|07:30', label: 'Vie 9 Mayo — 07:30 hrs', spots: 3 },
      { value: '2026-05-23|07:30', label: 'Vie 23 Mayo — 07:30 hrs', spots: 5 },
      { value: '2026-06-06|07:30', label: 'Vie 6 Junio — 07:30 hrs', spots: 8 },
      { value: '2026-06-20|07:30', label: 'Vie 20 Junio — 07:30 hrs', spots: 6 }
    ]
  },
  'gillmore': {
    name: 'Viña Gillmore',
    dates: [
      { value: '2026-05-04|09:00', label: 'Dom 4 Mayo — 09:00 hrs', spots: 10 },
      { value: '2026-05-11|09:00', label: 'Dom 11 Mayo — 09:00 hrs', spots: 8 },
      { value: '2026-05-18|09:00', label: 'Dom 18 Mayo — 09:00 hrs', spots: 14 },
      { value: '2026-05-25|09:00', label: 'Dom 25 Mayo — 09:00 hrs', spots: 12 },
      { value: '2026-06-08|09:00', label: 'Dom 8 Junio — 09:00 hrs', spots: 14 },
      { value: '2026-06-22|09:00', label: 'Dom 22 Junio — 09:00 hrs', spots: 10 }
    ]
  }
};

// ── POPULATE DATE SELECTS ON PAGE LOAD ───────────────
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('select.fecha-tour').forEach(select => {
    const tourId = select.dataset.tour;
    const schedule = tourSchedules[tourId];
    if (!schedule) return;

    // Clear & add placeholder
    select.innerHTML = '<option value="" disabled selected>Seleccione fecha y horario</option>';

    schedule.dates.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d.value;
      opt.textContent = `${d.label} — ${d.spots} cupos`;
      if (d.spots === 0) {
        opt.disabled = true;
        opt.textContent += ' (Agotado)';
      }
      select.appendChild(opt);
    });
  });
});

// ── RUT VALIDATION (MÓDULO 11) ──────────────────────
function cleanRut(rut) {
  return rut.replace(/[^0-9kK]/g, '').toUpperCase();
}

function validateRut(rut) {
  const clean = cleanRut(rut);
  if (clean.length < 2) return false;

  const body = clean.slice(0, -1);
  const dv   = clean.slice(-1);

  // body must be all digits
  if (!/^\d+$/.test(body)) return false;

  // modulo 11 algorithm
  let sum = 0;
  let mul = 2;
  for (let i = body.length - 1; i >= 0; i--) {
    sum += parseInt(body[i]) * mul;
    mul = mul === 7 ? 2 : mul + 1;
  }
  const remainder = 11 - (sum % 11);
  let expected;
  if (remainder === 11) expected = '0';
  else if (remainder === 10) expected = 'K';
  else expected = String(remainder);

  return dv === expected;
}

// ── PHONE VALIDATION (CHILEAN) ──────────────────────
function validatePhone(phone) {
  // Accept: +56912345678, +56 9 1234 5678, 912345678, 9 1234 5678, etc.
  const clean = phone.replace(/[\s\-().]/g, '');
  // Chilean mobile: +569XXXXXXXX or 9XXXXXXXX
  return /^(\+?56)?9\d{8}$/.test(clean);
}

// ── EMAIL VALIDATION ────────────────────────────────
function validateEmail(email) {
  // RFC 5322 simplified
  return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/.test(email);
}

// ── BOOKING STORAGE (localStorage) ──────────────────
function getBookings() {
  try {
    return JSON.parse(localStorage.getItem('vinedos_bookings') || '[]');
  } catch {
    return [];
  }
}

function saveBooking(data) {
  const bookings = getBookings();
  bookings.push(data);
  localStorage.setItem('vinedos_bookings', JSON.stringify(bookings));
}

function hasExistingBooking(rut, tourId) {
  const cleanedRut = cleanRut(rut);
  return getBookings().find(b => cleanRut(b.rut) === cleanedRut && b.tourId === tourId);
}

function hasAnyBookingByRut(rut) {
  const cleanedRut = cleanRut(rut);
  return getBookings().filter(b => cleanRut(b.rut) === cleanedRut);
}

// ── FORM VALIDATION & SUBMIT ────────────────────────
function submitForm(e, form) {
  e.preventDefault();

  // Clear previous errors
  form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
  form.querySelectorAll('.error-msg').forEach(el => el.remove());

  // Hide any previous duplicate message
  const bookingForm = form.closest('.booking-form');
  const duplicateDiv = bookingForm.querySelector('.form-duplicate');
  if (duplicateDiv) duplicateDiv.style.display = 'none';

  const inputs = form.querySelectorAll('input[required], select[required]');
  let valid = true;

  // Find specific fields
  const nombreInput = form.querySelector('input[type="text"]');
  const rutInput    = form.querySelector('input[placeholder*="12.345"]');
  const telInput    = form.querySelector('input[type="tel"]');
  const emailInput  = form.querySelector('input[type="email"]');
  const fechaSelect = form.querySelector('select.fecha-tour');
  const tourId      = fechaSelect ? fechaSelect.dataset.tour : '';

  // 1) Check all required fields are filled
  inputs.forEach(input => {
    input.classList.remove('error');
    const prev = input.nextElementSibling;
    if (prev && prev.classList.contains('error-msg')) prev.remove();

    if (!input.value || !input.value.trim()) {
      showError(input, 'Este campo es obligatorio');
      valid = false;
    }
  });

  if (!valid) return;

  // 2) Advanced RUT validation (módulo 11)
  if (rutInput && rutInput.value) {
    if (!validateRut(rutInput.value)) {
      showError(rutInput, 'RUT inválido. Verifique el dígito verificador');
      valid = false;
    }
  }

  // 3) Phone validation
  if (telInput && telInput.value) {
    if (!validatePhone(telInput.value)) {
      showError(telInput, 'Formato: +56 9 XXXX XXXX (9 dígitos móvil)');
      valid = false;
    }
  }

  // 4) Email validation
  if (emailInput && emailInput.value) {
    if (!validateEmail(emailInput.value)) {
      showError(emailInput, 'Ingresa un correo electrónico válido');
      valid = false;
    }
  }

  if (!valid) return;

  // 5) Check for duplicate booking
  if (rutInput && tourId) {
    const existingBooking = hasExistingBooking(rutInput.value, tourId);
    if (existingBooking) {
      // Show duplicate message
      if (duplicateDiv) {
        const tourName = tourSchedules[tourId]?.name || tourId;
        duplicateDiv.querySelector('.duplicate-tour-name').textContent = tourName;
        duplicateDiv.querySelector('.duplicate-date').textContent = existingBooking.fechaLabel || existingBooking.fecha;
        duplicateDiv.querySelector('.duplicate-rut').textContent = existingBooking.rut;
        duplicateDiv.style.display = 'block';
      }
      return;
    }

    // Also check if they have bookings in other tours (informational, but still allow)
    const otherBookings = hasAnyBookingByRut(rutInput.value);
    if (otherBookings.length > 0) {
      // They already have a booking elsewhere — block
      if (duplicateDiv) {
        const existingTourName = tourSchedules[otherBookings[0].tourId]?.name || otherBookings[0].tourId;
        duplicateDiv.querySelector('.duplicate-tour-name').textContent = existingTourName;
        duplicateDiv.querySelector('.duplicate-date').textContent = otherBookings[0].fechaLabel || otherBookings[0].fecha;
        duplicateDiv.querySelector('.duplicate-rut').textContent = otherBookings[0].rut;
        duplicateDiv.style.display = 'block';
      }
      return;
    }
  }

  // 6) All valid — save booking and show success
  const fechaValue = fechaSelect ? fechaSelect.value : '';
  const fechaLabel = fechaSelect ? fechaSelect.options[fechaSelect.selectedIndex].textContent : '';

  saveBooking({
    nombre: nombreInput ? nombreInput.value.trim() : '',
    rut: rutInput ? rutInput.value.trim() : '',
    telefono: telInput ? telInput.value.trim() : '',
    email: emailInput ? emailInput.value.trim() : '',
    fecha: fechaValue,
    fechaLabel: fechaLabel,
    tourId: tourId,
    timestamp: new Date().toISOString()
  });

  const success = bookingForm.querySelector('.form-success');
  form.style.display = 'none';
  if (duplicateDiv) duplicateDiv.style.display = 'none';
  success.style.display = 'block';
}

function showError(input, msg) {
  // Prevent duplicate error messages
  clearError(input);
  input.classList.add('error');
  const span = document.createElement('span');
  span.className = 'error-msg';
  span.textContent = msg;
  input.insertAdjacentElement('afterend', span);
}

function clearError(input) {
  input.classList.remove('error');
  const next = input.nextElementSibling;
  if (next && next.classList.contains('error-msg')) next.remove();
}

// ── REAL-TIME VALIDATION ON BLUR ─────────────────────
// RUT: validate on blur
document.querySelectorAll('input[placeholder*="12.345"]').forEach(inp => {
  inp.addEventListener('blur', function() {
    clearError(this);
    if (this.value.trim() === '') return; // skip if empty (submit handles required)
    if (!validateRut(this.value)) {
      showError(this, '✗ RUT inválido — el dígito verificador no coincide');
    }
  });
  inp.addEventListener('input', function() {
    // Clear error as user types corrections
    if (this.classList.contains('error') && this.value.trim() && validateRut(this.value)) {
      clearError(this);
    }
  });
});

// Phone: validate on blur
document.querySelectorAll('input[type="tel"]').forEach(inp => {
  inp.addEventListener('blur', function() {
    clearError(this);
    if (this.value.trim() === '') return;
    if (!validatePhone(this.value)) {
      showError(this, '✗ Teléfono inválido — formato: +56 9 XXXX XXXX');
    }
  });
  inp.addEventListener('input', function() {
    if (this.classList.contains('error') && this.value.trim() && validatePhone(this.value)) {
      clearError(this);
    }
  });
});

// Email: validate on blur
document.querySelectorAll('input[type="email"]').forEach(inp => {
  inp.addEventListener('blur', function() {
    clearError(this);
    if (this.value.trim() === '') return;
    if (!validateEmail(this.value)) {
      showError(this, '✗ Correo inválido — ejemplo: nombre@dominio.cl');
    }
  });
  inp.addEventListener('input', function() {
    if (this.classList.contains('error') && this.value.trim() && validateEmail(this.value)) {
      clearError(this);
    }
  });
});

// ── RUT AUTO-FORMAT ─────────────────────────────────
document.querySelectorAll('input[placeholder*="12.345"], input[placeholder*="RUT"], input[placeholder*="rut"]').forEach(inp => {
  inp.addEventListener('input', function() {
    let v = this.value.replace(/[^0-9kK]/g, '');
    if (v.length > 1) {
      const body = v.slice(0, -1);
      const dv   = v.slice(-1);
      const formatted = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
      this.value = formatted + '-' + dv;
    }
  });
});

// ── PHONE AUTO-FORMAT ───────────────────────────────
document.querySelectorAll('input[type="tel"]').forEach(inp => {
  inp.addEventListener('input', function() {
    let v = this.value.replace(/[^\d+]/g, '');
    // Auto-prepend +56 9 if user starts typing digits
    if (v.length > 0 && !v.startsWith('+') && !v.startsWith('56')) {
      if (v.startsWith('9') && v.length <= 9) {
        // Format as +56 9 XXXX XXXX
        const digits = v;
        if (digits.length > 5) {
          this.value = '+56 ' + digits[0] + ' ' + digits.slice(1,5) + ' ' + digits.slice(5);
        } else if (digits.length > 1) {
          this.value = '+56 ' + digits[0] + ' ' + digits.slice(1);
        } else {
          this.value = '+56 ' + digits;
        }
        return;
      }
    }
    // If already has +56, format nicely
    if (v.startsWith('+56') || v.startsWith('56')) {
      const prefix = v.startsWith('+') ? '+56' : '56';
      const rest = v.startsWith('+56') ? v.slice(3) : v.slice(2);
      if (rest.length > 5) {
        this.value = '+56 ' + rest[0] + ' ' + rest.slice(1,5) + ' ' + rest.slice(5,9);
      } else if (rest.length > 1) {
        this.value = '+56 ' + rest[0] + ' ' + rest.slice(1);
      } else if (rest.length === 1) {
        this.value = '+56 ' + rest;
      }
    }
  });
});

// ── ITINERARY TOGGLE ─────────────────────────────────
function toggleItinerary(btn) {
  const detail = btn.nextElementSibling;
  const isOpen = detail.classList.contains('open');

  if (isOpen) {
    // collapse
    detail.style.maxHeight = detail.scrollHeight + 'px';
    requestAnimationFrame(() => {
      detail.style.maxHeight = '0';
    });
    detail.classList.remove('open');
    btn.classList.remove('active');
  } else {
    // expand
    detail.classList.add('open');
    btn.classList.add('active');
    detail.style.maxHeight = detail.scrollHeight + 'px';
    // after transition, allow natural height for dynamic content
    detail.addEventListener('transitionend', function handler() {
      if (detail.classList.contains('open')) {
        detail.style.maxHeight = 'none';
      }
      detail.removeEventListener('transitionend', handler);
    });
  }
}

// ── BOTÓN VOLVER AL INICIO ───────────────────────────
const btnTop = document.getElementById('btn-top');
window.addEventListener('scroll', () => {
  btnTop.classList.toggle('visible', window.scrollY > 400);
});
