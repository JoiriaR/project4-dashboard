// app.js
// This file updates the profile card based on user input

// Store profile updates
const profileStore = (function () {
  let profileHistory = []; // private (closure)

  function add(profile) {
    profileHistory.push(profile);
  }

  function getAll() {
    return profileHistory;
  }

  function sortByName() {
    profileHistory.sort((a, b) => a.name.localeCompare(b.name));
  }

  return { add, getAll, sortByName };
})();

const form = document.getElementById("profileForm");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const colorInput = document.getElementById("colorInput");

const displayName = document.getElementById("displayName");
const displayEmail = document.getElementById("displayEmail");
const displayColor = document.getElementById("displayColor");

const messageEl = document.getElementById("message");

function showMessage(text, isError = false) {
  messageEl.textContent = text;
  messageEl.style.color = isError ? "red" : "green";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop page refresh
  
  const name = nameInput.value.trim();
const email = emailInput.value.trim();
const color = colorInput.value.trim();

if (name === "" || email === "" || color === "") {
  showMessage("Please fill out all fields.", true);
  return;
}

if (!isValidEmail(email)) {
  showMessage("Please enter a valid email.", true);
  return;
}

showMessage("Profile updated successfully!");
  
  // Create profile object
const profile = {
    name: nameInput.value,
    email: emailInput.value,
    color: colorInput.value
};

profileStore.add(profile);

  displayName.textContent = nameInput.value;
  displayEmail.textContent = emailInput.value;
  displayColor.textContent = colorInput.value;
});

const historyList = document.getElementById("historyList");
const showHistoryBtn = document.getElementById("showHistoryBtn");
const sortHistoryBtn = document.getElementById("sortHistoryBtn");

function displayHistory() {
  historyList.innerHTML = "";

profileStore.getAll().forEach(profile => {
    const li = document.createElement("li");
    li.textContent = `${profile.name} - ${profile.email} - ${profile.color}`;
    historyList.appendChild(li);
  });
}

showHistoryBtn.addEventListener("click", function() {
  displayHistory();
});

sortHistoryBtn.addEventListener("click", function() {
  profileStore.sortByName();
  displayHistory();
});
fetch('http://localhost:3000/api/items')
  .then(res => res.json())
  .then(data => {
    console.log(data);

    // example: display items
    const container = document.getElementById("items");

    data.forEach(item => {
      const div = document.createElement("div");
      div.textContent = item.name;
      container.appendChild(div);
    });
  })
  .catch(err => console.error(err));