let complaints = [];
let feedbacks = [];
let isLoggedIn = false;

showPage('home');

/* PAGE CONTROL */
function showPage(page) {

  if (!isLoggedIn && (page === 'submit' || page === 'history')) {
    alert("Please login first!");
    page = 'login';
  }

  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  document.getElementById(page + 'Page').classList.remove('hidden');

  if (page === 'login') {
    header.style.display = 'none';
    footer.style.display = 'none';
  } else {
    header.style.display = 'flex';
    footer.style.display = 'block';
  }
}

/* LOGIN */
function loginUser(e) {
  e.preventDefault();

  let user = loginName.value;
  let pass = loginPass.value;

  if (user === "sakshi" && pass === "@999") {
    isLoggedIn = true;
    alert("Login Success");
    showPage('home');
  } else {
    alert("Wrong login");
  }
}

/* ADD COMPLAINT */
function addComplaint(e) {
  e.preventDefault();

  complaints.push({
    name: name.value,
    flat: flat.value,
    category: category.value,
    desc: desc.value,
    status: "pending"
  });

  updateUI();
  showPage('home');
}

/* UPDATE UI */
function updateUI() {

  let pending = complaints.filter(c => c.status === "pending").length;
  let progress = complaints.filter(c => c.status === "progress").length;
  let resolved = complaints.filter(c => c.status === "resolved").length;

  document.getElementById("pending").innerText = pending;
  document.getElementById("progress").innerText = progress;
  document.getElementById("resolved").innerText = resolved;

  document.getElementById("list").innerHTML =
    complaints.map((c, i) =>
      `<div class="card">
        ${c.name} - ${c.category}<br>
        Status: ${c.status}<br>
        <button onclick="updateStatus(${i}, 'progress')">Start</button>
        <button onclick="updateStatus(${i}, 'resolved')">Resolve</button>
      </div>`
    ).join("");
}

/* STATUS UPDATE */
function updateStatus(index, status) {
  complaints[index].status = status;
  updateUI();
}

/* FEEDBACK */
function feedback() {
  let msg = prompt("Write feedback:");
  if (msg) {
    feedbacks.push(msg);
    feedbackList.innerHTML =
      feedbacks.map(f => `<div>💬 ${f}</div>`).join("");
  }
}

/* MENU */
function toggleMenu() {
  navMenu.classList.toggle('show');
}