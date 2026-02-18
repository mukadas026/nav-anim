const navItemContainers = document.querySelectorAll('.nav-item-container');

navItemContainers.forEach(container => {
  container.querySelector('.nav-item').addEventListener('click', (e) => {
    e.preventDefault();
    if (container.classList.contains('active')) return;

    navItemContainers.forEach(c => c.classList.remove('active'));

    const path = container.querySelector('.nav-indicator path');
    path.style.animation = 'none';
    void path.offsetHeight;
    path.style.animation = '';

    container.classList.add('active');
  });
});
