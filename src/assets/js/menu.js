
// 1. Define the State
const menuState = {
    isOpen: false
};

// 2. Define the Actions (Methods)
const toggleMenu = () => {
    menuState.isOpen = !menuState.isOpen;
    renderMenu();
};

const closeMenu = () => {
    menuState.isOpen = false;
    renderMenu();
};

// 3. Define the Render function (This acts like Vue's reactivity system)
const renderMenu = () => {
    const canvasMenu = document.getElementById('canvas-menu');
    const overlay = document.getElementById('overlay');

    if (!canvasMenu || !overlay) return;

    if (menuState.isOpen) {
        canvasMenu.classList.remove('-translate-x-full');
        overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    } else {
        canvasMenu.classList.add('-translate-x-full');
        overlay.classList.add('hidden');
        document.body.style.overflow = '';
    }
};

// 4. Initialize Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-menu');
    const closeBtn = document.getElementById('close-menu');
    const overlay = document.getElementById('overlay');
    const navLinks = document.querySelectorAll('#canvas-menu nav a');

    // Bind Toggle events
    if (openBtn) openBtn.addEventListener('click', toggleMenu);
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    if (overlay) overlay.addEventListener('click', closeMenu);

    // Auto-close menu on link click (important for SPAs)
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
});
