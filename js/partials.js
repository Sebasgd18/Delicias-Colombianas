/* ********************************** */
/*               HEADER               */
/* ********************************** */
const btnToggleResponsive = document.querySelector('.btn-toggle');
const menuResponsive = document.querySelector('.menu-responsive');
const header = document.querySelector('header');

btnToggleResponsive.addEventListener('click', () => {
	const iconBars = document.querySelector('.fa-bars');
	const iconClose = document.querySelector('.fa-xmark');

	// Activar el menú responsive
	if (iconBars.classList.contains('active')) {
		iconBars.classList.remove('active');
		iconClose.classList.add('active');
		menuResponsive.classList.add('show');
		menuResponsive.style.top = `${header.clientHeight}px`;
	}
	// Cerrar el menú responsive
	else {
		iconBars.classList.add('active');
		iconClose.classList.remove('active');
		menuResponsive.classList.remove('show');
	}
});


/* ********************************** */
/*          SCROLL A RESERVA          */
/* ********************************** */
(function () {
	const bookingId = 'reserva';

	function getBookingEl() {
		return document.getElementById(bookingId);
	}

	function computeScrollTop(targetEl) {
		const headerHeight = header ? header.clientHeight : 0;
		const EXTRA_GAP = 18; // espacio adicional
		const rect = targetEl.getBoundingClientRect();
		return window.pageYOffset + rect.top - headerHeight - EXTRA_GAP;
	}

	function initReservaLinks() {
		const anchors = document.querySelectorAll('a[href*="reserva"]');
		if (!anchors.length) return;

		anchors.forEach(a => {
			a.addEventListener('click', function (evt) {
				const targetBooking = getBookingEl();
				if (!targetBooking) return;

				evt.preventDefault();

				const top = computeScrollTop(targetBooking);
				window.scrollTo({ top, behavior: 'smooth' });

				// Opcional: enfocar el primer input del formulario
				setTimeout(() => {
					const firstInput = targetBooking.querySelector('input, select, textarea, button');
					if (firstInput) firstInput.focus({ preventScroll: true });
					history.replaceState(null, '', '#' + bookingId);
				}, 600);
			});
		});
	}

	initReservaLinks();
})();
