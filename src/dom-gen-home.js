import { createBox, createTextBox } from "./dom-elements";

export default function createHome(){
    const homeWrapper = createBox('div', 'home-wrapper', document.body);
    const homeBackground = createBox('div', 'home-background', homeWrapper);
    const homeSection = createBox('section', 'home', homeBackground);
    homeWrapper.id = 'home';
    const homeTitle = createTextBox('div', 'home__title', 'Welcome to Ichiraku!', homeSection);
    homeTitle.classList.add('title');
    const homeContent = createTextBox('div', 'home__content', 'Sit down, slurp loud, and taste ramen worthy of a shinobi!', homeSection);

    const aboutSection = createBox('section', 'about', homeWrapper);
    const aboutTitle = createTextBox('div', 'about__title', 'Our Story', aboutSection);
    aboutTitle.classList.add('title');
    const aboutContent = createTextBox('div', 'about__content', 'Ichiraku Ramen is the famous ramen shop from the anime Naruto, where Naruto longed for a bowl of ramen after every mission. The name "Ichiraku" means "ramen is pleasure," perfectly capturing the joy and warmth that ramen brings to people. This website is a project inspired by that beloved spot, created purely for learning and practice. The idea also draws from the writers own experience visiting a local ramen store frequently during university days. While Ichiraku Raman exists only in the world of Naruto, this site aims to celebrate its spirit—delicious ramen, friendly vibes, and the simple pleasures of sharing a meal.', aboutSection);

    return homeWrapper;
}