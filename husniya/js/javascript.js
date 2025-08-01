document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.dropdown-toggle');
  const dropdown = document.querySelector('.dropdown-menu');
  const icon = toggle.querySelector('.dropdown-icon');

  toggle.addEventListener('click', (e) => {
    e.preventDefault();
    dropdown.classList.toggle('hidden');
    icon.classList.toggle('rotate');
  });
});

        const toggleBtn = document.getElementById('toggleSidebar');
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('mainContent');

        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            mainContent.classList.toggle('with-sidebar');
        });