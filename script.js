// Megamenús: hover en escritorio, clic en móviles y navegación por teclado.
const navigation = document.querySelector('.product-nav');
const items = [...navigation.querySelectorAll('.mega-item')];
const hoverDevice = window.matchMedia('(hover: hover) and (pointer: fine)');
let activeItem = null;

function closeMenu() {
    if (!activeItem) return;

    activeItem.querySelector('button').setAttribute('aria-expanded', 'false');
    activeItem.querySelector('.mega-panel').hidden = true;
    activeItem = null;
}

function openMenu(item) {
    if (activeItem === item) return;

    closeMenu();
    activeItem = item;
    item.querySelector('button').setAttribute('aria-expanded', 'true');
    item.querySelector('.mega-panel').hidden = false;
}

items.forEach((item) => {
    const button = item.querySelector('button');

    item.addEventListener('pointerenter', (event) => {
        if (hoverDevice.matches && event.pointerType === 'mouse') {
            openMenu(item);
        }
    });

    button.addEventListener('click', (event) => {
        if (activeItem === item) {
            if (event.detail === 0 || !hoverDevice.matches) closeMenu();
        } else {
            openMenu(item);
        }
    });

    item.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });
});

navigation.addEventListener('pointerleave', (event) => {
    if (hoverDevice.matches && event.pointerType === 'mouse' &&
        !activeItem?.querySelector('.mega-panel').contains(document.activeElement)) {
        closeMenu();
    }
});

navigation.addEventListener('focusout', (event) => {
    if (!navigation.contains(event.relatedTarget)) closeMenu();
});

document.addEventListener('click', (event) => {
    if (!navigation.contains(event.target)) closeMenu();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activeItem) {
        const button = activeItem.querySelector('button');
        closeMenu();
        button.focus();
    }
});
