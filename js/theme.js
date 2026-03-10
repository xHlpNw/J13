function toggleTheme() {
  document.body.classList.toggle("dark");

  const icon = document.querySelector('button img');
  
  if (icon.style.filter === 'invert(1)' || icon.style.filter === 'invert(100%)') {
    icon.style.filter = 'none';
  } else {
    icon.style.filter = 'invert(1)';
  }
}