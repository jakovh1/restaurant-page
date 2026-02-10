const dishComponent = (url, name) => {
  const dishContainer = document.createElement('div');
  dishContainer.classList.add('dish-container');

  const dishImage = document.createElement('img');
  dishImage.src = url;
  dishImage.alt = name

  const dishHeading = document.createElement('h3');
  dishHeading.textContent = name;

  dishContainer.append(dishImage, dishHeading);

  return dishContainer;
}

export { dishComponent };