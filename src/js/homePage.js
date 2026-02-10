const homePage = () => {
  const contentContainer = document.getElementById('content');
  contentContainer.innerHTML = '';
  const homePageContainer = document.createElement('div');
  const heroTextDiv = document.createElement('div');
  const homeHeading = document.createElement('h1');
  const heroTextParagraph = document.createElement('p');

  const hoursDiv = document.createElement('div');
  const hoursDivHeading = document.createElement('h2');
  const hoursDivParagraph = document.createElement('p');
  hoursDivParagraph.innerHTML = `Sunday: 8am - 8pm<br />
                                 Monday: 6am - 6pm<br />
                                 Tuesday: 6am - 6pm<br />
                                 Wednesday: 6am - 6pm<br />
                                 Thursday: 6am - 10pm<br />
                                 Friday: 6am - 10pm<br />
                                 Saturday: 8am - 10pm<br />`;
  
  const locationDiv = document.createElement('div');
  const locationDivHeading = document.createElement('h2');
  const locationDivParagraph = document.createElement('p');

  homePageContainer.classList.add('home-page-container');
  hoursDiv.classList.add('hours-container');
  locationDiv.classList.add('location-container')

  homeHeading.textContent = "Oltre l'Otto";
  heroTextParagraph.textContent = 'Forget endless menus and overwhelming choices—step into a world where every dish is a masterpiece, crafted for those who truly know how to enjoy life, one bite at a time. From the silken swirl of our risotto to the golden heart of our carbonara, every plate is a celebration of hand-picked ingredients and timeless tradition.';
  hoursDivHeading.textContent = 'Hours';
  locationDivHeading.textContent = 'Location';
  locationDivParagraph.textContent = '123 Forest Drive, Forestville, Maine';

  hoursDiv.append(hoursDivHeading, hoursDivParagraph);
  locationDiv.append(locationDivHeading, locationDivParagraph);
  homePageContainer.append(homeHeading, heroTextParagraph, hoursDiv, locationDiv);
  contentContainer.append(homePageContainer);
}

export { homePage };