document.addEventListener("DOMContentLoaded", async () => {
  try {
    // Fetch and parse the JSON
    const response = await fetch("data.json");
    const data = await response.json();

    // Build HTML rows
    let spots = data.map(spot => {
      const { name, description, location } = spot;
      const link = `https://www.google.com/maps?q=${location[0]},${location[1]}`;
      return `
        <tr>
          <td>${name}</td>
          <td>${description}</td>
          <td><a class="btn" href="${link}" target="_blank">Link to location in Google Maps.</a></td>
        </tr>
      `;
    }).join("");

    // Insert into table
    document.getElementById("sdtopspots").innerHTML += spots;

  } catch (error) {
    console.error("Error loading data:", error);
  }
});

