import { createBox, createLinks, createTextBox } from './dom-elements';

export default function createFooter() {
    const footer = createBox('footer', undefined, document.body);
    footer.appendChild(document.createTextNode('Created by '));
    footer.appendChild(createLinks('Ali Haider', "https://github.com/alihaider1145"));
    footer.appendChild(document.createTextNode(' for '));
    footer.appendChild(createLinks('The Odin Project', "https://theodinproject.com"));

    return footer;
}