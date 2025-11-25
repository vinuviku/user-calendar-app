// Load events from LocalStorage when page loads
document.addEventListener("DOMContentLoaded", loadEvents);

// Handle form submit
document.getElementById("userForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const dob = document.getElementById("dob").value;
  const anniversary = document.getElementById("anniversary").value;

  const events = getStoredEvents();

  // Add birthday
  events.push({
    type: "Birthday",
    name: name,
    date: dob
  });

  // Add anniversary if provided
  if (anniversary) {
    events.push({
      type: "Anniversary",
      name: name,
      date: anniversary
    });
  }

  localStorage.setItem("events", JSON.stringify(events));

  loadEvents();  // refresh list
  event.target.reset();  // clear form
});

// Get stored events
function getStoredEvents() {
  const events = localStorage.getItem("events");
  return events ? JSON.parse(events) : [];
}

// Display events
function loadEvents() {
  const calendar = document.getElementById("calendar");
  calendar.innerHTML = "";

  const events = getStoredEvents();

  events.forEach((event, index) => {
    const div = document.createElement("div");
    div.classList.add("event");
    div.innerHTML = `
      <strong>${event.name}</strong> — ${event.type}<br>
      Date: ${event.date}
      <br>
      <button class="delete-btn" onclick="deleteEvent(${index})">Delete</button>
    `;
    calendar.appendChild(div);
  });
}

// Delete an event
function deleteEvent(index) {
  const events = getStoredEvents();
  events.splice(index, 1);
  localStorage.setItem("events", JSON.stringify(events));
  loadEvents();
}
