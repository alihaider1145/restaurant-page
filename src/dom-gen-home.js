import { createBox, createTextBox } from "./dom-elements";

export default function createHome(){
    const homeWrapper = createBox('div', 'home-wrapper', document.body);
    const homeSection = createBox('section', 'home', homeWrapper);
    homeWrapper.id = 'home';
    const homeTitle = createTextBox('div', 'home__title', 'Welcome to Ichiraku!', homeSection);
    homeTitle.classList.add('title');
    const homeContent = createTextBox('div', 'home__content', 'Sit down, slurp loud, and taste ramen worthy of a shinobi!', homeSection);
}