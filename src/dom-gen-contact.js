import { createBox, createTextBox } from './dom-elements';

export default function createContact() {
    const contactWrapper = createBox('div', 'contact-wrapper', document.body);
    const contactSection = createBox('section', 'contact', contactWrapper);
    contactSection.id = 'contact';
    const contactTitle = createTextBox('div', 'contact__title', 'Contact Us', contactSection);
    contactTitle.classList.add('title');
    const contactContent = createBox('div', 'contact__content', contactSection);
    contactContent.innerHTML = `absolutelyareal@gmail.com <br> 123 456 789`;

    return contactWrapper;
}