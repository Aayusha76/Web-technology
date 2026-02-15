/* ===================================================== */
/* MUNICIPAL EVENT MANAGEMENT SYSTEM - COMPLETE SCRIPT */
/* ===================================================== */

/* ------------------ LOCAL STORAGE SETUP ------------------ */

// Load from localStorage or initialize empty array
let events = JSON.parse(localStorage.getItem("municipalEvents")) || [];

// If empty, preload default events
if (events.length === 0) {
    events = [
        { id: 1, name: "Clean City Campaign", date: "2026-03-12", location: "City Park", description: "Community cleanliness drive." },
        { id: 2, name: "Cultural Festival", date: "2026-04-05", location: "Town Hall", description: "Celebration of local traditions." },
        { id: 3, name: "Tree Plantation Drive", date: "2026-05-01", location: "Green Belt Area", description: "Environmental initiative." },
        { id: 4, name: "Health Awareness Camp", date: "2026-06-15", location: "Community Center", description: "Free health checkups." },
        { id: 5, name: "Youth Sports Tournament", date: "2026-07-20", location: "Municipal Stadium", description: "Inter-ward competition." },
        { id: 6, name: "Public Budget Meeting", date: "2026-08-10", location: "Municipal Office", description: "Annual budget discussion." },
        { id: 7, name: "Women Empowerment Seminar", date: "2026-09-18", location: "Conference Hall", description: "Skill development session." },
        { id: 8, name: "Road Safety Workshop", date: "2026-10-22", location: "Traffic Department", description: "Awareness program." }
    ];

    localStorage.setItem("municipalEvents", JSON.stringify(events));
}

/* ------------------ RENDER EVENTS ------------------ */

const container = document.getElementById("eventsContainer");

function renderEvents(list = events) {
    if (!container) return;

    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>No events found.</p>";
        return;
    }

    list.forEach(event => {
        const card = document.createElement("div");
        card.className = "event-card";

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p><strong>Location:</strong> ${event.location}</p>
            <p>${event.description}</p>
            <div class="card-actions">
                <button class="delete-btn" data-id="${event.id}">Delete</button>
            </div>
        `;

        container.appendChild(card);
    });
}

/* ------------------ DELETE EVENT ------------------ */

if (container) {
    container.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete-btn")) {
            const id = Number(e.target.getAttribute("data-id"));
            events = events.filter(event => event.id !== id);
            localStorage.setItem("municipalEvents", JSON.stringify(events));
            renderEvents();
        }
    });
}

/* ------------------ SEARCH FUNCTION ------------------ */

const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("input", () => {
        const value = searchInput.value.toLowerCase();
        const filtered = events.filter(event =>
            event.name.toLowerCase().includes(value)
        );
        renderEvents(filtered);
    });
}

/* ------------------ MODAL FUNCTIONALITY ------------------ */

const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const modal = document.getElementById("eventModal");
const eventForm = document.getElementById("eventForm");

if (openModalBtn && modal) {
    openModalBtn.addEventListener("click", () => {
        modal.style.display = "flex";
    });
}

if (closeModalBtn && modal) {
    closeModalBtn.addEventListener("click", () => {
        modal.style.display = "none";
        if (eventForm) eventForm.reset();
    });
}

// Close modal when clicking outside
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
        if (eventForm) eventForm.reset();
    }
});

/* ------------------ ADD EVENT ------------------ */

if (eventForm) {
    eventForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const newEvent = {
            id: Date.now(),
            name: document.getElementById("eventName").value,
            date: document.getElementById("eventDate").value,
            location: document.getElementById("eventLocation").value,
            description: document.getElementById("eventDescription").value
        };

        events.push(newEvent);
        localStorage.setItem("municipalEvents", JSON.stringify(events));

        window.location.href = "events.html";
    });
}


/* ------------------ INITIAL RENDER ------------------ */

renderEvents();
