
const serviceData = {
  mechanic: {
    title: "Find a Mechanic",
    highlight: "Nearby vehicle repair",
    icon: "🔧",
    label: "Mechanic Assistance",
    description: "Find assistance for vehicle problems and request a mechanic for repairs, inspections and maintenance.",
    features: [
      ["🔍", "Find repair assistance", "Describe your vehicle problem and request suitable repair support."],
      ["📍", "Location-based request", "Share your location so an available service partner can assess the request."],
      ["🧰", "Multiple repair needs", "Request help for common two-wheeler and car problems."]
    ],
    steps: [
      "Select your vehicle and describe the issue.",
      "Share your location and preferred time.",
      "Submit your request for service confirmation."
    ],
    warning: "Mechanic matching and availability are not live in this frontend demo. A connected backend and verified mechanic network are required."
  },

  puncture: {
    title: "Puncture Repair",
    highlight: "Tyre assistance",
    icon: "🛞",
    label: "Roadside Assistance",
    description: "Request help when your car or two-wheeler gets a flat tyre or puncture during a journey.",
    features: [
      ["🛞", "Tyre repair request", "Describe the puncture and tyre condition."],
      ["📍", "Share your location", "Provide your current location for service assessment."],
      ["🚘", "Vehicle support", "Enter your vehicle type and model."]
    ],
    steps: [
      "Choose your vehicle type.",
      "Enter the puncture details and location.",
      "Submit your request for confirmation."
    ],
    warning: "Do not attempt a roadside repair in an unsafe traffic location. Move to a safe place and seek appropriate roadside assistance."
  },

  breakdown: {
    title: "Breakdown Assistance",
    highlight: "Roadside support",
    icon: "🚗",
    label: "Emergency Vehicle Support",
    description: "Request assistance if your vehicle stops working unexpectedly or develops a problem during travel.",
    features: [
      ["⚠️", "Report a breakdown", "Describe warning lights, sounds or vehicle symptoms."],
      ["📍", "Location details", "Share where your vehicle has stopped."],
      ["🧑‍🔧", "Repair assessment", "Request an inspection from a suitable service partner."]
    ],
    steps: [
      "Select the vehicle and describe the breakdown.",
      "Share your location and contact information.",
      "Submit the roadside assistance request."
    ],
    warning: "If you are in immediate danger, move away from traffic and contact local emergency services. This website demo does not dispatch emergency responders."
  },

  fuel: {
    title: "Fuel Assistance",
    highlight: "Fuel support request",
    icon: "⛽",
    label: "Fuel Assistance",
    description: "Request support if your vehicle runs out of fuel. Any fulfilment must comply with applicable fuel transport and safety requirements.",
    features: [
      ["⛽", "Fuel type details", "Specify the vehicle and required fuel type."],
      ["📍", "Service location", "Provide your location for availability assessment."],
      ["📞", "Request confirmation", "Submit your details for provider confirmation."]
    ],
    steps: [
      "Enter your vehicle and fuel type.",
      "Share the location where help is needed.",
      "Submit a request for availability confirmation."
    ],
    warning: "Fuel delivery is subject to local law, approved handling, provider authorisation and safety rules. This demo does not arrange or deliver fuel."
  },

  washing: {
    title: "Vehicle Washing",
    highlight: "Keep your vehicle clean",
    icon: "🧽",
    label: "Vehicle Cleaning",
    description: "Request vehicle cleaning services for cars and two-wheelers, with service requirements selected during booking.",
    features: [
      ["🚘", "Car cleaning", "Request exterior or interior cleaning."],
      ["🏍️", "Two-wheeler cleaning", "Request a suitable wash for your bike or scooter."],
      ["📅", "Choose a time", "Select a preferred date and time for the service."]
    ],
    steps: [
      "Choose your vehicle type.",
      "Select the cleaning requirement.",
      "Submit your preferred date and location."
    ],
    warning: "Cleaning packages, prices and service availability must be confirmed by the actual service provider."
  },

  "car-wash": {
    title: "Doorstep Car Wash",
    highlight: "Car cleaning at your location",
    icon: "🚿",
    label: "Doorstep Cleaning",
    description: "Request car washing at your home, office or another suitable location, subject to service-area availability.",
    features: [
      ["🏠", "Convenient location", "Enter the address where the car is parked."],
      ["✨", "Cleaning options", "Describe the exterior or interior cleaning you need."],
      ["🕒", "Preferred schedule", "Choose a suitable service date and time."]
    ],
    steps: [
      "Enter your car details and address.",
      "Choose the cleaning service.",
      "Submit the request for provider confirmation."
    ],
    warning: "Water access, parking permissions, local restrictions and service availability may affect doorstep washing."
  },

  "spare-parts": {
    title: "Spare Parts",
    highlight: "Vehicle parts and accessories",
    icon: "⚙️",
    label: "Parts & Accessories",
    description: "Request assistance in finding compatible vehicle spare parts and accessories for your car or two-wheeler.",
    features: [
      ["🔩", "Part requirements", "Describe the spare part or accessory you need."],
      ["🚘", "Vehicle compatibility", "Provide the make, model and year of your vehicle."],
      ["💬", "Quotation request", "Ask a supplier to confirm compatibility, stock and price."]
    ],
    steps: [
      "Enter vehicle details.",
      "Describe the required part or accessory.",
      "Submit your enquiry for supplier confirmation."
    ],
    warning: "Part compatibility, authenticity, stock and pricing must be verified by the supplier before purchase."
  },

  "ai-diagnosis": {
    title: "AI Vehicle Diagnosis",
    highlight: "Understand vehicle symptoms",
    icon: "🤖",
    label: "AI Vehicle Support",
    description: "Use a guided symptom questionnaire to organise vehicle problems and receive general suggestions for the next checks.",
    features: [
      ["🧠", "Symptom guidance", "Describe common vehicle symptoms in a guided flow."],
      ["📋", "Issue summary", "Organise the information to share with a mechanic."],
      ["🔧", "Next-step suggestions", "Get general guidance about when to seek a professional inspection."]
    ],
    steps: [
      "Select the vehicle and describe its symptoms.",
      "Answer the guided questions.",
      "Review the general guidance and request a mechanic if needed."
    ],
    warning: "This page is not connected to an AI model or vehicle diagnostic hardware. Its guidance must not replace a qualified mechanic's inspection. Stop driving if the vehicle appears unsafe."
  },

  doorstep: {
    title: "Doorstep Service",
    highlight: "Vehicle maintenance at your location",
    icon: "🏠",
    label: "Convenient Vehicle Service",
    description: "Request routine vehicle maintenance or inspection at a location supported by a service partner.",
    features: [
      ["🧰", "Routine maintenance", "Describe the service or inspection you require."],
      ["📍", "Location selection", "Provide the address where the vehicle is available."],
      ["📆", "Schedule a visit", "Choose a preferred date and time."]
    ],
    steps: [
      "Select your vehicle and required service.",
      "Provide your location and contact details.",
      "Submit the request for confirmation."
    ],
    warning: "Some repairs require workshop tools or equipment and cannot safely be completed at the doorstep."
  }
};

function escapeServiceText(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

const page = document.querySelector("[data-service]");

if (page) {
  const serviceKey = page.dataset.service;
  const service = serviceData[serviceKey];

  if (!service) {
    page.innerHTML = `
      <div class="service-container">
        <h1>Service not found</h1>
        <p>Please return to the services catalogue.</p>
        <a href="index.html">Back to Services</a>
      </div>
    `;
  } else {
    const icon = document.getElementById("serviceIcon");
    const label = document.getElementById("serviceLabel");
    const title = document.getElementById("serviceTitle");
    const description = document.getElementById("serviceDescription");
    const featureGrid = document.getElementById("featureGrid");
    const stepsContainer = document.getElementById("serviceSteps");
    const warning = document.getElementById("serviceWarning");
    const bookButton = document.getElementById("bookServiceButton");
    const bottomButton = document.getElementById("bottomBookButton");

    document.title = `${service.title} | EZYMECHANIC`;

    if (
      !icon || !label || !title || !description ||
      !featureGrid || !stepsContainer || !warning ||
      !bookButton || !bottomButton
    ) {
      console.error("Some required service page HTML elements are missing.");
    } else {
      icon.textContent = service.icon;
      label.textContent = service.label;

      title.innerHTML =
        `${escapeServiceText(service.title)} <span>${escapeServiceText(service.highlight)}</span>`;

      description.textContent = service.description;

      featureGrid.innerHTML = service.features.map(item => `
        <article class="service-feature">
          <div class="feature-icon">${item[0]}</div>
          <h3>${escapeServiceText(item[1])}</h3>
          <p>${escapeServiceText(item[2])}</p>
        </article>
      `).join("");

      stepsContainer.innerHTML = service.steps.map((step, index) => `
        <article class="service-step">
          <div class="service-step-number">0${index + 1}</div>
          <p>${escapeServiceText(step)}</p>
        </article>
      `).join("");

      warning.textContent = service.warning;

      const bookingLink =
        `../booking.html?service=${encodeURIComponent(service.title)}`;

      bookButton.href = bookingLink;
      bottomButton.href = bookingLink;
    }
  }
}
