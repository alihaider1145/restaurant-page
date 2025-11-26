import { createBox, createMenuCards, createTextBox } from "./dom-elements";

export default function createMenu(){
    const menuWrapper = createBox('div', 'menu-wrapper', document.body);
    const menuSection = createBox('section', 'menu', menuWrapper);
    menuSection.id = 'menu';
    const menuTitle = createTextBox('div', 'menu__title', 'Menu', menuSection);
    menuTitle.classList.add('title');
    const menuContent = createBox('div', 'menu__content', menuSection);

    const items = [
  {
    title: "Naruto’s Classic Miso Ramen",
    price: "45 ryō",
    desc: "A hearty miso broth with tender noodles, sliced pork, and naruto swirls—simple, comforting, iconic."
  },
  {
    title: "Shippuden Spicy Tonkotsu",
    price: "55 ryō",
    desc: "Rich tonkotsu broth kicked up with a bold chili blend for a fiery upgrade."
  },
  {
    title: "Hokage Supreme Ramen",
    price: "70 ryō",
    desc: "A loaded bowl with extra pork, egg, bamboo shoots, and a richer broth fit for a Hokage."
  },
  {
    title: "Uzumaki Swirl Seafood Bowl",
    price: "60 ryō",
    desc: "Light, savory broth filled with shrimp, squid, and fish cake spirals."
  },
  {
    title: "Shadow Clone Double Ramen",
    price: "65 ryō",
    desc: "Double noodles, double toppings, double satisfaction—Naruto-style overkill."
  },
  {
    title: "Rasengan Chili Burst Ramen",
    price: "58 ryō",
    desc: "A rotating mix of hot spices that hits like a spinning burst of heat."
  },
  {
    title: "Nine-Tails Fire Ramen",
    price: "75 ryō",
    desc: "Deep red broth infused with extra-hot chili oil for those who want maximum burn."
  },
  {
    title: "Leaf Village Chicken Shio",
    price: "50 ryō",
    desc: "Clean, bright salt-based broth with tender chicken slices and fresh greens."
  },
  {
    title: "Ichiraku Deluxe Pork Ramen",
    price: "55 ryō",
    desc: "Classic Ichiraku style with thick-cut pork and a perfectly balanced broth."
  },
  {
    title: "ANBU Black Ops Black Garlic Ramen",
    price: "68 ryō",
    desc: "Dark, aromatic broth powered by roasted black garlic and bold spices."
  },
  {
    title: "Sage Mode Mushroom Ramen",
    price: "48 ryō",
    desc: "Earthy mushroom broth with shiitake, enoki, and herbs for a nature-themed bowl."
  },
  {
    title: "Chūnin Exam Power Bowl",
    price: "52 ryō",
    desc: "A high-energy mix of noodles, egg, chicken, and extra veggies to boost stamina."
  },
  {
    title: "Hidden Leaf Veggie Harmony",
    price: "40 ryō",
    desc: "A comforting vegetable broth packed with colorful fresh toppings."
  },
  {
    title: "Uchiha Flame Roasted Ramen",
    price: "62 ryō",
    desc: "Smoky, flame-roasted pork slices served in a deep, slightly spicy broth."
  },
  {
    title: "Ichiraku Midnight Beef Bowl",
    price: "67 ryō",
    desc: "Slow-cooked beef in a darker, richer broth perfect for late-night cravings."
  }
];

const menuCard = items.map(item => {
  const card = createBox("div", "menu__card", menuContent);

  createTextBox("h3", null, item.title, card);
  createTextBox("h4", null, item.price, card);
  createTextBox("p",  null, item.desc,  card);

  return card;
});

return menuWrapper;
}