  const btn = document.getElementById('showSectionBtn');
  const section = document.getElementById('mySection');

  btn.addEventListener('click', () => {
    section.classList.toggle('hidden'); // toggles Tailwind's hidden class
  });