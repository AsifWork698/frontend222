// Replace this with your actual deployed backend URL (no trailing slash)
const API_URL = "https://backend222-ashy.vercel.app";

// Add a name
async function addName() {
    const name = document.getElementById("nameInput").value.trim();
    if (!name) return alert("Enter a name");

    try {
        const res = await fetch(`${API_URL}/add`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name })
        });

        const data = await res.json();
        console.log(data); // optional: see server response
        document.getElementById("nameInput").value = "";
        loadNames();
    } catch (err) {
        console.error("Error adding name:", err);
        alert("Failed to add name. Check console.");
    }
}

// Load all names
async function loadNames() {
    try {
        const res = await fetch(`${API_URL}/all`);
        const names = await res.json();

        const ul = document.getElementById("nameList");
        ul.innerHTML = "";
        names.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item.name;
            ul.appendChild(li);
        });
    } catch (err) {
        console.error("Error loading names:", err);
        alert("Failed to load names. Check console.");
    }
}

// Attach event listener
document.getElementById("addBtn").addEventListener("click", addName);

// Optional: Enter key triggers addName
document.getElementById("nameInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") addName();
});

// Load names on page load
window.addEventListener("DOMContentLoaded", loadNames);
