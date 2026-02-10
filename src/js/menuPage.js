import Menu from '../assets/menuData';
import { dishComponent } from './dishComponent';

const menuPage = () => {
  const contentContainer = document.getElementById('content');
  contentContainer.innerHTML = '';
  
  const menuBodyContainer = document.createElement('div');
  menuBodyContainer.classList.add('menu-body-container');
  
  const mainDishesContainer = document.createElement('div');
  mainDishesContainer.classList.add('main-dishes-container');

  Menu.dishes.forEach(dish => {
    let newDish = dishComponent(dish.img, dish.name);
    mainDishesContainer.append(newDish);
  });

  const sidesContainer = document.createElement('div');
  sidesContainer.classList.add('sides-container');

  Menu.sides.forEach(side => {
    let newSide = dishComponent(side.img, side.name);
    sidesContainer.append(newSide);
  });

  const beveragesContainer = document.createElement('div');
  beveragesContainer.classList.add('sides-container');

  Menu.beverages.forEach(beverage => {
    let newBeverage = dishComponent(beverage.img, beverage.name);
    beveragesContainer.append(newBeverage);
  })


  menuBodyContainer.append(mainDishesContainer, sidesContainer, beveragesContainer);
  contentContainer.append(menuBodyContainer);
}

export { menuPage };