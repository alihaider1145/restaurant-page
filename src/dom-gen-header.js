import { createBox, createNavButton } from './dom-elements';

export default function createHeader() {
    const header = createBox('header', undefined, document.body);
    const nav = createBox('nav', undefined, header);
    const navButtonsInfo = [
        { text: 'Home', href: '#home' },
        { text: 'Menu', href: '#menu' },
        { text: 'Contact Us', href: '#contact' }
    ];
    const navButtons = navButtonsInfo.map(btn => {
        return createNavButton(btn.text, btn.href, nav);
    });

    console.log(navButtons);
    return navButtons;
}