const apiKey = "YOUR_API_KEY"; // Replace with your actual API key
const city = "London";
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

fetch(url)
  .then(response => {
    if (!response.ok) {
      throw new Error("Weather data not found");
    }
    return response.json();
  })
  .then(data => {
    console.log("Weather in", data.name);
    console.log("Temperature:", data.main.temp + "°C");
    console.log("Condition:", data.weather[0].description);
  })
  .catch(error => {
    console.error("Error fetching weather data:", error);
  });
