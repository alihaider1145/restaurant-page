import { createBox, createTextBox } from './dom-elements';

export default function createContact() {
    const contactBackground = createBox('div', 'contact-background', document.body);
    const locationWrapper = createBox('div', 'location-wrapper', contactBackground);
    const locationSection = createBox('section', undefined, locationWrapper);
    locationSection.id = 'location';
    const locationTitle = createTextBox('div', 'location__title', 'Location', locationSection);
    locationTitle.classList.add('title');
    const locationContent = createBox('div', 'location__content', locationSection);
    locationContent.innerHTML = "<span>Studio Pierrot</span> <br> Shiromenjaku <br> Mitaka <br> Tokyo <br> Japan"


    const contactWrapper = createBox('div', 'contact-wrapper', contactBackground);
    const contactSection = createBox('section', 'contact', contactWrapper);
    contactSection.id = 'contact';
    const contactTitle = createTextBox('div', 'contact__title', 'Contact Us', contactSection);
    contactTitle.classList.add('title');
    const contactContent = createBox('div', 'contact__content', contactSection);
    contactContent.innerHTML = `absolutelyareal@gmail.com <br> 123 456 789`;
    return contactBackground;
}