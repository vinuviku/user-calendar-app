const apiURL = "https://script.google.com/macros/s/AKfycbzUMYZluXddR5kusxMXD3hBc9fs1taY6XESTpY6DWixF0o4iLVCwJQC5b3DND2BEULf/exec";  // Replace with your Google Apps Script Web App URL

document.addEventListener("DOMContentLoaded", function () {

  // Initialize FullCalendar
  const calendarEl = document.getElementById("calendar");
  const calendar = new FullCalendar.Calendar(calendarEl, {
    initialView: "dayGridMonth",
    height: "600px",
    events: apiURL,   // GET loads events from Google Sheets

    eventClick: function(info) {
      alert(info.event.title + "\nDate: " + info.event.start.toDateString());
    }
  });

  calendar.render();

  // Submit event form
  document.getElementById("userForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const dob = document.getElementById("dob").value;
    const anniversary = document.getElementById("anniversary").value;

    const data = { name, dob, anniversary };

    fetch(apiURL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    })
    .then(() => {
      alert("Event Saved!");
      calendar.refetchEvents();   // reload events from Google Sheets
      event.target.reset();
    })
    .catch(err => alert("Error: " + err));
  });
});
