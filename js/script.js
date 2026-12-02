
// Get the two tab buttons
const recordsTab = document.getElementById("recordsTab");
const labTab = document.getElementById("labTab");

const recordsView = document.getElementById("records-view");
const labResultsView = document.getElementById("lab-results-view");

recordsTab.addEventListener("click", function () {
    recordsTab.classList.add("active");
    labTab.classList.remove("active");

    recordsView.hidden = false;
    labResultsView.hidden = true;
});

labTab.addEventListener("click", function () {
    labTab.classList.add("active");
    recordsTab.classList.remove("active");

    recordsView.hidden = true;
    labResultsView.hidden = false;
});



const historyCards = document.querySelectorAll(".history-card");



const prescriptionsView = document.getElementById("prescriptions-view");
const backFromPrescriptions = document.getElementById("backFromPrescriptions");
const medicalReportsView = document.getElementById("medical-reports-view");
const backFromReports = document.getElementById("backFromReports");
const visitHistoryView = document.getElementById("visit-history-view");
const backToRecords = document.getElementById("backToRecords");
historyCards.forEach(function(card) {
    card.addEventListener("click", function() {
        const pageName = card.getAttribute("data-page");

        if (pageName === "Lab Results") {
            labTab.click();
        } 
        else if (pageName === "Visit History") {
            recordsView.hidden = true;
            labResultsView.hidden = true;
            prescriptionsView.hidden = true;
            visitHistoryView.hidden = false;
        }
        else if (pageName === "Prescriptions") {
            recordsView.hidden = true;
            labResultsView.hidden = true;
            visitHistoryView.hidden = true;
            prescriptionsView.hidden = false;
}
else if (pageName === "Medical Reports") {
    recordsView.hidden = true;
    labResultsView.hidden = true;
    visitHistoryView.hidden = true;
    prescriptionsView.hidden = true;
    medicalReportsView.hidden = false;
}
else {
    alert(pageName + " details are not available yet.");
}
    });
});

backToRecords.addEventListener("click", function() {
    visitHistoryView.hidden = true;
    recordsView.hidden = false;
});

backFromPrescriptions.addEventListener("click", function() {
    prescriptionsView.hidden = true;
    recordsView.hidden = false;
});
backFromReports.addEventListener("click", function() {
    medicalReportsView.hidden = true;
    recordsView.hidden = false;
});




// Get document management buttons
const viewButton = document.getElementById("viewButton");
const downloadButton = document.getElementById("downloadButton");
const shareButton = document.getElementById("shareButton");
const printButton = document.getElementById("printButton");

// View button
const documentPreview = document.getElementById("documentPreview");
const closePreview = document.getElementById("closePreview");

viewButton.addEventListener("click", function() {
    documentPreview.hidden = false;
});

closePreview.addEventListener("click", function() {
    documentPreview.hidden = true;
});

// Download button
downloadButton.addEventListener("click", function() {
    const report = `
TRACKMED
Patient Medical Report

Patient: Sarah Johnson
Document: General Medical Report
Date: 02 December 2026

Report Summary:
This is a demonstration medical report
for the TrackMed application.

Status: Completed

Sample document — not real patient information.
    `;

    const blob = new Blob([report], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "TrackMed-Medical-Report.txt";
    link.click();

    URL.revokeObjectURL(url);
});

// Share button
shareButton.addEventListener("click", async function() {
    const reportText = `
TrackMed - Medical Report

Patient: Sarah Johnson
Document: General Medical Report
Date: 02 December 2026

This is a demonstration medical report.
Sample document — not real patient information.
    `;

    if (navigator.share) {
        try {
            await navigator.share({
                title: "TrackMed Medical Report",
                text: reportText
            });
        } catch (error) {
            if (error.name !== "AbortError") {
                alert("Unable to share the report.");
            }
        }
    } else {
        alert("Sharing is not supported by this browser.");
    }
});

// Request Print button
printButton.addEventListener("click", function() {
    const confirmed = confirm(
        "Would you like to request a printed copy of your medical report?"
    );

    if (confirmed) {
        alert("Your print request has been submitted successfully!");
    }
});

// Select all navigation buttons
const navButtons = document.querySelectorAll(".nav-button");

// Add click events to navigation buttons
navButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove selected class from all buttons
        navButtons.forEach(function(navButton) {
            navButton.classList.remove("selected");
        });

        // Highlight the clicked button
        button.classList.add("selected");

        // Get the selected page name
        const pageName = button.getAttribute("data-page");

        if (pageName === "Records") {
    recordsView.hidden = false;
    labResultsView.hidden = true;
    visitHistoryView.hidden = true;
    prescriptionsView.hidden = true;
    medicalReportsView.hidden = true;

    recordsTab.classList.add("active");
    labTab.classList.remove("active");
}

    });

});

// Get the weather button and display areas
const weatherButton = document.getElementById("weather-button");
const weatherContent = document.getElementById("weather-content");
const weatherStatus = document.getElementById("weather-status");
const weatherLocation = document.getElementById("weather-location");

// When the user clicks the weather button
weatherButton.addEventListener("click", function() {

    // Check if the browser supports location
    if (!navigator.geolocation) {
        weatherStatus.textContent =
            "Your browser does not support location services.";
        return;
    }

    weatherStatus.textContent = "Getting your location...";

    // Ask the user for their location
    navigator.geolocation.getCurrentPosition(

        async function(position) {

            // Get latitude and longitude
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            weatherStatus.textContent = "Loading live weather...";

            try {

                // Build the API address
                const apiURL =
                    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

                // Request weather data
                const response = await fetch(apiURL);

                if (!response.ok) {
                    throw new Error("Weather request failed.");
                }

                // Convert the response into JavaScript data
                const data = await response.json();

                // Get the current weather information
                const weather = data.current;

                // Display the weather
                weatherLocation.textContent = "Your location";

                weatherContent.innerHTML = `
                    <h2>${weather.temperature_2m}°C</h2>
                    <p>Feels like: ${weather.apparent_temperature}°C</p>
                    <p>Humidity: ${weather.relative_humidity_2m}%</p>
                    <p>Wind speed: ${weather.wind_speed_10m} km/h</p>
                    <p>Weather code: ${weather.weather_code}</p>
                `;

                weatherStatus.textContent = "Weather updated successfully.";

            } catch (error) {

                weatherStatus.textContent =
                    "Unable to load weather. Please try again.";

            }

        },

        function(error) {

            weatherStatus.textContent =
                "Location permission denied or unavailable.";

        }

    );

});
