// This file contains the JavaScript for the website's interactive elements.
// It handles both the mobile navigation menu toggle and the hero section slideshow.

window.onload = function() {
    // --- Mobile Navigation Menu Interactivity ---
    // Get references to the navigation toggle button and the navigation list
    const navToggle = document.getElementById('nav-toggle');
    const navList = document.querySelector('.nav-list');

    // Check if both elements exist on the page to prevent errors
    if (navToggle && navList) {
        // Add a click event listener to the navigation toggle button
        navToggle.addEventListener('click', () => {
            // Toggle the 'active' class on the navigation list.
            // This class will be used by CSS to show/hide the menu.
            navList.classList.toggle('active');

            // Also toggle the 'active' class on the button itself.
            // This is used by CSS to animate the hamburger icon (e.g., turn into an 'X').
            navToggle.classList.toggle('active');
        });

        // Optional: Add event listeners to close the menu when a navigation link is clicked.
        // This improves user experience on mobile, as the menu often stays open after a selection.
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                // Remove the 'active' class from both the nav list and the toggle button
                // to close the menu and reset the icon.
                navList.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }

    // --- Hero Section Slideshow Functionality (primarily for index.html) ---
    let slideIndex = 0;
    let slideshowTimeout; // Variable to hold the setTimeout reference

    function showSlides() {
      let i;
      let slides = document.getElementsByClassName("mySlides");
      let dots = document.getElementsByClassName("dot");

      // Check if slideshow elements exist before trying to manipulate them
      // This prevents errors on pages that don't have a slideshow (e.g., Services, About)
      if (slides.length === 0 || dots.length === 0) {
          return; // Exit if no slideshow elements are found
      }

      // Hide all slides
      for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
      }

      // Remove the active class from all dots
      for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
      }

      // Increment the slide index
      slideIndex++;
      // Reset the index if it exceeds the number of slides
      if (slideIndex > slides.length) {
        slideIndex = 1;
      }

      // Show the current slide and add the active class to the corresponding dot
      slides[slideIndex - 1].style.display = "block";
      dots[slideIndex - 1].className += " active";

      // Set a timeout to call this function again after 4 seconds
      slideshowTimeout = setTimeout(showSlides, 4000); // Change image every 4 seconds
    }

    // Function to handle dot clicks
    function currentSlide(n) {
      // Clear the existing timeout to prevent the automatic slideshow from interfering
      clearTimeout(slideshowTimeout);
      slideIndex = n - 1; // Set the index to the clicked dot's position
      showSlides(); // Show the new slide immediately
    }

    // Call showSlides to start the slideshow only if it's the index page
    // This check ensures the slideshow script only runs where its elements are present.
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        showSlides();
    }
};
