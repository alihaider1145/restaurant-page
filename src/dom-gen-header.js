import { createBox, createNavButton } from './dom-elements';

export default function createHeader() {
    const header = createBox('header', undefined, document.body);
    const nav = createBox('nav', undefined, header);
    const navButtons = [
        { text: 'Home', href: '#home' },
        { text: 'About', href: '#about' },
        { text: 'Menu', href: '#menu' },
        { text: 'Location', href: '#location' },
        { text: 'Contact Us', href: '#contact' }
    ];
    navButtons.forEach(btn => {
        const navButton = createNavButton(btn.text, btn.href, nav);
    });
}