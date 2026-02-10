import Employees from "../assets/employeesData";

const contactPage = () => {
  const contentContainer = document.getElementById('content');
  contentContainer.innerHTML = '';

  const contactContainer = document.createElement('div');
  contactContainer.classList.add('contact-container')

  const contactHeading = document.createElement('h1');
  contactHeading.textContent = "Contact Us";
  contactContainer.append(contactHeading);

  Employees.forEach(employee => {
    let contactDataContainer = document.createElement('div');
    let contactDataHeading = document.createElement('h3');
    let contactNumber = document.createElement('p');
    let contactEmail = document.createElement('p');

    contactDataHeading.textContent = employee.role;
    contactNumber.textContent = employee.number;
    contactEmail.textContent = employee.email;

    contactDataContainer.append(contactDataHeading, contactNumber, contactEmail);
    contactContainer.append(contactDataContainer);
  });


  contentContainer.append(contactContainer);
}

export { contactPage };