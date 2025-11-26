import "./css/background.css";
import "./css/style.css";
import home from './dom-gen-home';
import about from './dom-gen-about';
import menu from './dom-gen-menu';
import location from './dom-gen-location';
import contact from './dom-gen-contact';
import footer from './dom-gen-footer';
import header from './dom-gen-header';

const navButtonsDOM = header();
const homeDOM = home();
const menuDOM = menu();
const locationDOM = location();
const contactDOM = contact();
const footerDOM = footer();

menuDOM.classList.add('hidden');
locationDOM.classList.add('hidden');
contactDOM.classList.add('hidden');

navButtonsDOM[0].addEventListener('click', () => {
    menuDOM.classList.add('hidden');
    locationDOM.classList.add('hidden');
    contactDOM.classList.add('hidden');
    homeDOM.classList.remove('hidden');
});

navButtonsDOM[1].addEventListener('click', () => {
    homeDOM.classList.add('hidden');
    locationDOM.classList.add('hidden');
    contactDOM.classList.add('hidden');
    menuDOM.classList.remove('hidden');
});

navButtonsDOM[2].addEventListener('click', () => {
    homeDOM.classList.add('hidden');
    menuDOM.classList.add('hidden');
    locationDOM.classList.remove('hidden');
    contactDOM.classList.remove('hidden');
});
