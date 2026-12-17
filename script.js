
// ==============================
// Mobile Navigation Menu
// ==============================

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

// Open and close the navigation menu
menuToggle.addEventListener('click', function () {

    const isOpen = nav.classList.toggle('open');

    menuToggle.setAttribute('aria-expanded', isOpen);

});


// Close the menu after clicking any navigation link
const navLinks = document.querySelectorAll('.main-nav a');

navLinks.forEach(function (link) {

    link.addEventListener('click', function () {

        nav.classList.remove('open');

        menuToggle.setAttribute('aria-expanded', 'false');

    });

});


// ==============================
// Automatic Copyright Year
// ==============================

// Display the current year in the footer
const currentYear = new Date().getFullYear();

document.getElementById('year').textContent = currentYear;


// ==============================
// Contact Form Validation
// ==============================

const form = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

// Handle contact form submission
form.addEventListener('submit', function (event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Remove any previous error message
    feedback.classList.remove('error');


    // Check whether all required fields are valid
    if (!form.checkValidity()) {

        form.reportValidity();

        feedback.textContent =
            'Please complete all fields with valid information.';

        feedback.classList.add('error');

        return;
    }


    // Show a success message
    feedback.textContent =
        'Thanks! Your enquiry is valid. Connect this form to a backend to receive submissions.';


    // Clear the form after successful validation
    form.reset();

});
