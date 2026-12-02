const btn = document.getElementById('showSectionBtn');
const section = document.getElementById('mySection');

btn.addEventListener('click', () => {
  section.classList.toggle('hidden'); // toggles Tailwind's hidden class

  if (section.classList.contains("hidden")) {
    console.log("hamburger")
    btn.src = "./images/hamburger.png"
  }
  else {
    btn.src = "./images/hamX.png"
  }
});

