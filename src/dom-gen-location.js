import { createBox, createTextBox } from './dom-elements';

export default function createLocation() {
    const locationWrapper = createBox('div', 'location-wrapper', document.body);
    const locationSection = createBox('section', undefined, locationWrapper);
    locationSection.id = 'location';
    const locationTitle = createTextBox('div', 'location__title', 'Location', locationSection);
    locationTitle.classList.add('title');
    const locationContent = createBox('div', 'location__content', locationSection);
    locationContent.innerHTML = "<span>Studio Pierrot</span> <br> Shiromenjaku <br> Mitaka <br> Tokyo <br> Japan"

    return locationWrapper;
}