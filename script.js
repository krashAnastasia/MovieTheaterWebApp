document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('navbarBurger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (burger && mobileMenu) {
    const setAria = (open) => {
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    burger.addEventListener('click', () => {
      burger.classList.toggle('active');
      mobileMenu.classList.toggle('active');

      const isOpen = burger.classList.contains('active');
      setAria(isOpen);
    });

    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        burger.classList.remove('active');
        mobileMenu.classList.remove('active');
        setAria(false);
      });
    });
  }

  // Chip selection logic
  const chipGroups = document.querySelectorAll('[data-group]');

  chipGroups.forEach(group => {
    const chips = group.querySelectorAll('.chip');

    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('chip--active'));
        chip.classList.add('chip--active');
      });
    });
  });

  // Seat selection logic
  const seatElements = document.querySelectorAll('.seat');

  seatElements.forEach(seat => {
    if (seat.classList.contains('seat--unavailable')) return;

    seat.addEventListener('click', () => {
      if (seat.classList.contains('seat--selected')) {
        seat.classList.remove('seat--selected');
        seat.classList.add('seat--available');
      } else if (seat.classList.contains('seat--available')) {
        seat.classList.remove('seat--available');
        seat.classList.add('seat--selected');
      }
    });
  });

  // Checkout payment form formatting and numeric validation
  const cardInput = document.getElementById('card-number');
  if (cardInput) {
    cardInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '').substring(0, 16);
      value = value.replace(/(.{4})/g, '$1 ').trim();
      e.target.value = value;
    });
  }

  const expInput = document.getElementById('card-exp');
  if (expInput) {
    expInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '').substring(0, 4);

      if (value.length >= 3) {
        value = value.substring(0, 2) + '/' + value.substring(2);
      }

      e.target.value = value;
    });
  }

  const cvcInput = document.getElementById('card-cvc');
  if (cvcInput) {
    cvcInput.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/\D/g, '').substring(0, 3);
    });
  }
});
