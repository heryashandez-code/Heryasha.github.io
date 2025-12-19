/* Theme Toggle (Saved Preference) */
const toggle = document.getElementById("themeToggle");
if (localStorage.theme === "dark") document.body.classList.add("dark");

toggle.onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.theme = document.body.classList.contains("dark") ? "dark" : "light";
};

/* Scroll to Top */
const scrollBtn = document.getElementById("scrollTop");
window.onscroll = () => {
  scrollBtn.style.display = window.scrollY > 200 ? "block" : "none";
};
scrollBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

/* Falling Flowers */
const flowers = document.querySelector(".flowers");
for (let i = 0; i < 20; i++) {
  let f = document.createElement("span");
  f.textContent = "🌸";
  f.style.left = Math.random() * 100 + "vw";
  f.style.animationDuration = 5 + Math.random() * 5 + "s";
  flowers.appendChild(f);
}

/* Mini Mood */
function changeMood() {
  const moods = ["😊 Happy", "😌 Calm", "😴 Sleepy", "🤍 Peaceful", "😔 Upset","😡 mad", "🤕 Not feeling well"]
  document.getElementById("mood").textContent =
    moods[Math.floor(Math.random() * moods.length)];
}

/* Compliment Generator */
function generateCompliment() {
  const compliments = [
    "You have are amazing ✨",
    "You’re doing great 💜",
    "This blog feels so cozy 🌸",
    "You’re creative and unique 💙","I feel you🌹", "Dont get up💪🏻", "Bored 🥱 "
  ];
  document.getElementById("compliment").textContent =
    compliments[Math.floor(Math.random() * compliments.length)];
}

/* Blog Modal */
function openModal(title, text) {
  document.getElementById("modal").style.display = "block";
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalText").textContent = text;
}
function closeModal() {
  document.getElementById("modal").style.display = "none";
}

/* Comments */
function saveComment() {
  const box = document.getElementById("commentBox");
  if (!box.value) return;
  const li = document.createElement("li");
  li.textContent = box.value;
  document.getElementById("comments").appendChild(li);
  box.value = "";
}