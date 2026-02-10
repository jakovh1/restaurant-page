import "./styles.scss";
import { homePage  } from "./js/homePage";
import { menuPage } from "./js/menuPage";
import { contactPage } from "./js/contact";

const pageHandlers = { menu: menuPage, home: homePage, contact: contactPage };

homePage();

document.querySelectorAll('.nav-button').forEach(button => {
  button.addEventListener('click', () => {
    const id = button.id;
    const handler = pageHandlers[id];
    if (handler) handler();
  });
});