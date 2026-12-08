// 1. Our database of dummy events
const eventsList = [
    { id: 1, title: "Tech Innovators Summit 2026", date: "June 25, 2026", location: "Mumbai", desc: "Explore the future of Web AI and development." },
    { id: 2, title: "Global Music Festival", date: "July 02, 2026", location: "Goa", desc: "A massive beachside festival featuring top global artists." },
    { id: 3, title: "National Design Hackathon", date: "July 15, 2026", location: "Bangalore", desc: "Collaborate with designers to solve real-world problems." }
];

// 2. Find the grid element in our index.html where events should go
const eventsGrid = document.getElementById('events-grid');

// 3. This function loops through our events and builds the visual cards
function displayEvents() {
    eventsGrid.innerHTML = ""; // Clear any old content first

    eventsList.forEach(event => {
        // Create a blank HTML div element for the card
        const card = document.createElement('div');
        card.className = 'event-card';

        // Fill the card with the event's information
        card.innerHTML = `
            <h3>${event.title}</h3>
            <p><strong>📅 Date:</strong> ${event.date}</p>
            <p><strong>📍 Location:</strong> ${event.location}</p>
            <p>${event.desc}</p>
            <button class="register-btn" onclick="openRegistrationForm(${event.id}, '${event.title}')">Register Now</button>
        `;

        // Put this completed card inside our main grid container
        eventsGrid.appendChild(card);
    });
}

// Run this function immediately when the website loads!
displayEvents();

// 4. Find the popup elements from index.html
const modal = document.getElementById('registration-modal');
const modalTitle = document.getElementById('modal-event-title');
const hiddenInputId = document.getElementById('event-id-input');
const closeModalBtn = document.getElementById('close-modal');

// 5. Function to open the popup when a card button is clicked
function openRegistrationForm(eventId, eventTitle) {
    modal.style.display = "flex"; // Make the modal visible
    modalTitle.textContent = eventTitle; // Set the title inside the popup
    hiddenInputId.value = eventId; // Remember which event ID the user chose
}

// 6. Close the popup if the user clicks the "X" button
closeModalBtn.addEventListener('click', () => {
    modal.style.display = "none";
});

// 7. Find the form element
const registerForm = document.getElementById('register-form');

// 8. Listen for when the user submits the form
registerForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Stop the page from refreshing automatically

    // Get the values the user typed into the text boxes
    const nameInput = document.getElementById('username').value;
    const emailInput = document.getElementById('useremail').value;
    const selectedEventId = hiddenInputId.value;

    // Create a registration object
    const newRegistration = {
        name: nameInput,
        email: emailInput,
        eventId: selectedEventId
    };

    // Get existing registrations from memory, or start with an empty list [] if it's the first one
    let allRegistrations = JSON.parse(localStorage.getItem('registrations')) || [];

    // Add our new registration to the list
    allRegistrations.push(newRegistration);

    // Save the updated list back into the browser's memory
    localStorage.setItem('registrations', JSON.stringify(allRegistrations));

    // Show a success message to the user
    alert(`🎉 Success! Confirmation sent to ${emailInput}. You are registered for this event!`);

    // Reset the form text boxes and hide the popup
    registerForm.reset();
    modal.style.display = "none";
});

// 9. Find our new table body element
const tableBody = document.getElementById('table-body');

// 10. Function to read data and display it in the table
function displayRegistrations() {
    // Clear any old table rows so we don't duplicate them
    tableBody.innerHTML = "";

    // Pull the data out of memory
    let allRegistrations = JSON.parse(localStorage.getItem('registrations')) || [];

    // Loop through each registration and create a new row
    allRegistrations.forEach(reg => {
        // Find the event title using the saved eventId
        const matchingEvent = eventsList.find(e => e.id == reg.eventId);
        const eventTitle = matchingEvent ? matchingEvent.title : "Unknown Event";

        // Create a blank row element
        const row = document.createElement('tr');

        // Fill the row with columns for Name, Email, and Event Title
        row.innerHTML = `
            <td>${reg.name}</td>
            <td>${reg.email}</td>
            <td style="color: #1e3c72; font-weight: bold;">${eventTitle}</td>
        `;

        // Put the row inside our table
        tableBody.appendChild(row);
    });
}

// Run this function immediately when the website loads so past data shows up!
displayRegistrations();

// 11. UPDATE OUR EXISTING FORM LOGIC: 
// We need to make sure the table updates the exact millisecond a new person registers.
// Look at your existing form submit listener from yesterday, and just add 'displayRegistrations();' right before the end!
registerForm.addEventListener('submit', function(event) {
    // ... (your existing registration code remains exactly the same here) ...
    
    // Add this single line right at the bottom inside the submit function:
    displayRegistrations(); 
});