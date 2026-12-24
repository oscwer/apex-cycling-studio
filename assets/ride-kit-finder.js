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
