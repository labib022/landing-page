document.addEventListener('DOMContentLoaded', function () {
  const mobileMenu = document.getElementById('mobile-menu');
  const navbar = document.getElementById('navbar');

  // Event listener for the hamburger icon click
  mobileMenu.addEventListener('click', function () {
    // Toggle 'active' class to show/hide the navigation menu
    navbar.classList.toggle('active');

    // Change icon for better UX (hamburger to close icon)
    const icon = mobileMenu.querySelector('i');
    if (navbar.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times'); // Close icon (X)
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars'); // Menu icon
    }
  });

  // Close menu when a navigation link is clicked (on mobile)
  const navLinks = navbar.querySelectorAll('a');
  navLinks.forEach((link) => {
    link.addEventListener('click', function () {
      // Check if the screen width is mobile size (matching CSS media query)
      if (window.innerWidth <= 768) {
        navbar.classList.remove('active');
        // Reset icon to hamburger
        const icon = mobileMenu.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  });

  // Optional: Handle form submission (prevents default action for demonstration)
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      alert(
        'Form submitted successfully! (This is a static HTML/CSS/JS page, server-side processing is required for actual submission.)'
      );
      // Add actual form submission logic here (e.g., using fetch API)
    });
  }
});
