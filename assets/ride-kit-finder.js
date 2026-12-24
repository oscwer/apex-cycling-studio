function parseTemperature(value) {
  if (typeof value !== "string" || value.trim() === "") {
    return null;
  }

  const temperature = Number(value);

  if (!Number.isInteger(temperature)) {
    return null;
  }

  if (temperature < -20 || temperature > 50) {
    return null;
  }

  return temperature;
}

function getRideProducts(section) {
  const cards = section.querySelectorAll(
    "[data-ride-kit-product]"
  );

  return Array.from(cards).map((card) => {
    return {
      title: card.querySelector("h3").textContent.trim(),
      minTemp: parseTemperature(card.dataset.minTemp),
      maxTemp: parseTemperature(card.dataset.maxTemp),
      rideType: card.dataset.rideType,
      available: card.dataset.available === "true",
      element: card
    };
  });
}

function getRecommendations(products, temperature, rideType) {
  return products.filter((product) => {
    return (
      product.available &&
      product.minTemp !== null &&
      product.maxTemp !== null &&
      temperature >= product.minTemp &&
      temperature <= product.maxTemp &&
      (product.rideType === rideType || product.rideType === "all")
    );
  });
}

function initRideKitFinder() {
  const section = document.querySelector("#ride-kit-finder");

  if (!section || section.dataset.initialized === "true") {
    return;
  }

  section.dataset.initialized = "true";

  const products = getRideProducts(section);

  const temperatureInput = section.querySelector(
    "[data-temperature-input]"
  );

  const temperatureValue = section.querySelector(
    "[data-temperature-value]"
  );

  const rideTypeInput = section.querySelector(
    "[data-ride-type-input]"
  );

  const status = section.querySelector(
    "[data-recommendation-status]"
  );

  function updateRecommendations() {
    const temperature = Number(temperatureInput.value);
    const rideType = rideTypeInput.value;

    const recommendations = getRecommendations(
      products,
      temperature,
      rideType
    );

    temperatureValue.textContent = `${temperature} °C`;

    products.forEach((product) => {
      product.element.hidden = !recommendations.includes(product);
    });

    if (recommendations.length === 0) {
      status.textContent =
        "No products match your selected conditions. Try a different temperature or ride type.";
    } else {
      status.textContent =
        `${recommendations.length} recommended ${recommendations.length === 1 ? "product" : "products"}`;
    }
  }

  temperatureInput.addEventListener(
    "input",
    updateRecommendations
  );

  rideTypeInput.addEventListener(
    "change",
    updateRecommendations
  );

  updateRecommendations();
}

initRideKitFinder();

document.addEventListener("shopify:section:load", (event) => {
  if (event.target.querySelector("#ride-kit-finder")) {
    initRideKitFinder();
  }
});
