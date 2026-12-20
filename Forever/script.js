function filterProjects(category, button) {
  document.getElementById('grid').className = 'row filter-' + category;
  document.querySeletor('#filters .active').classList.remove('active');
  button.classList.add('active');
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();