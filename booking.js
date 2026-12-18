
const bookingForm = document.getElementById("bookingForm");
const serviceSelect = document.getElementById("service");
const locationBtn = document.getElementById("locationBtn");
const locationStatus = document.getElementById("locationStatus");

const confirmation = document.getElementById("confirmation");
const confirmationMessage = document.getElementById("confirmationMessage");
const newBookingBtn = document.getElementById("newBookingBtn");

// Set minimum appointment date to today.
const dateInput = document.getElementById("date");

const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;

// Select service automatically from the URL.
const params = new URLSearchParams(window.location.search);
const requestedService = params.get("service");

if (requestedService) {
  const match = [...serviceSelect.options].find(
    option =>
      option.value.toLowerCase() === requestedService.toLowerCase() ||
      option.text.toLowerCase() === requestedService.toLowerCase()
  );

  if (match) {
    serviceSelect.value = match.value;
  }
}

// Current location detection.
locationBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    locationStatus.textContent =
      "Location detection is not supported by this browser.";
    return;
  }

  locationStatus.textContent = "Getting your location...";
  locationBtn.disabled = true;

  navigator.geolocation.getCurrentPosition(
    position => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;

      const locationText =
        `GPS coordinates: ${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;

      const addressField = document.getElementById("address");

      addressField.value = addressField.value
        ? addressField.value + "\n" + locationText
        : locationText;

      locationStatus.textContent =
        "Location added. Please enter your full address too.";

      locationBtn.disabled = false;
    },
    error => {
      locationStatus.textContent =
        "Unable to get location. Please allow location permission and try again.";

      locationBtn.disabled = false;
    },
    {
      enableHighAccuracy: true,
      timeout: 15000,
      maximumAge: 0
    }
  );
});

// Submit booking.
bookingForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!bookingForm.reportValidity()) {
    return;
  }

  const formData = new FormData(bookingForm);

  const booking = {
    bookingId: "EZY" + Date.now(),
    service: formData.get("service"),
    vehicleType: formData.get("vehicleType"),
    vehicleNumber: formData.get("vehicleNumber"),
    problem: formData.get("problem"),
    customerName: formData.get("customerName"),
    mobile: formData.get("mobile"),
    address: formData.get("address"),
    date: formData.get("date"),
    time: formData.get("time"),
    createdAt: new Date().toISOString(),
    status: "Request saved - awaiting backend integration"
  };

  try {
    const existingBookings = JSON.parse(
      localStorage.getItem("ezymechanicBookings") || "[]"
    );

    existingBookings.push(booking);

    localStorage.setItem(
      "ezymechanicBookings",
      JSON.stringify(existingBookings)
    );

    confirmationMessage.textContent =
      `Request ID: ${booking.bookingId}. Your ${booking.service} request ` +
      `has been saved in this browser. This is a demo only; no mechanic ` +
      `has been notified and no appointment is confirmed.`;

    bookingForm.hidden = true;
    confirmation.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });

  } catch (error) {
    alert("Unable to save your request in this browser. Please try again.");
  }
});

// Start another booking.
newBookingBtn.addEventListener("click", () => {
  bookingForm.reset();
  dateInput.min = localToday;

  const requestedService = params.get("service");
  if (requestedService) {
    const match = [...serviceSelect.options].find(
      option =>
        option.value.toLowerCase() === requestedService.toLowerCase() ||
        option.text.toLowerCase() === requestedService.toLowerCase()
    );

    if (match) serviceSelect.value = match.value;
  }

  confirmation.hidden = true;
  bookingForm.hidden = false;
  locationStatus.textContent = "";

  window.scrollTo({ top: 0, behavior: "smooth" });
});
