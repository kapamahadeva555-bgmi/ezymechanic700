
// =================================
// EZYMECHANIC JAVASCRIPT
// =================================


// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MOBILE MENU AFTER NAVIGATION

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


// FIND SERVICES

function findServices() {

    const locationInput = document.getElementById("location");

    const location = locationInput.value.trim();

    if (!location) {

        alert("Please enter your location.");

        locationInput.focus();

        return;

    }

    alert(
        "Selected Location: " + location +
        "\nExplore the available vehicle services below."
    );

    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });

}


// BOOK SERVICE

function bookService() {

    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });

}


// SELECT SERVICE

function selectService(serviceName) {

    const location = document.getElementById("location").value.trim();

    alert(
        "Selected Service: " + serviceName +
        "\nLocation: " + (location || "Not provided") +
        "\n\nBooking functionality will be developed in the next stage."
    );

}


// EMERGENCY HELP

function emergencyHelp() {

    const confirmRequest = confirm(
        "Do you need emergency vehicle assistance?\n\n" +
        "This is currently a demonstration. No mechanic will be dispatched."
    );

    if (confirmRequest) {

        alert(
            "Emergency assistance is under development. " +
            "Please contact local roadside support if you need immediate help."
        );

    }

}


// LOGIN

function loginUser() {

    alert(
        "Customer login and registration will be available in a future development stage."
    );

}

function bookService() {
  window.location.href = "booking.html";
}