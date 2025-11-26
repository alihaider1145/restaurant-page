//for span texts, div texts, p, headings
export function createTextBox(type, classes, text, parent){
    const newBox = createBox(type, classes, parent);
    newBox.textContent = text;
    return newBox;
}

//for sections, divs, spans
export function createBox(type, classes, parent){
    const newBox = document.createElement(type);
    if (classes)
        newBox.classList.add(classes);
    if (parent)
        parent.appendChild(newBox);
    return newBox;
}

export function createMenuCards(title, price, desc, parent){
    const menuCard = createBox('div', 'menu-card', parent);
    const cardTitle = createTextBox('h3', undefined, title, menuCard);
    const cardPrice = createTextBox('h4', undefined, price, menuCard);
    const cardDesc = createTextBox('p', undefined, desc, menuCard);
    return menuCard;
}

export function createNavButton(text, link, parent){
    const newButton = createTextBox('a', undefined, text, parent);
    newButton.href = link;
    return newButton;
}

export function createLinks(text, link){
    const newLink = document.createElement('a');
    newLink.textContent = text;
    newLink.href = link;
    return newLink;
}