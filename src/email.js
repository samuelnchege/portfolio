// The Contact me session on submit with EmailJS service
// function sendEmail() {
//   let emailDetails = {
//     name: document.getElementById("fname").value,
//     email: document.getElementById("email").value,
//     subject: document.getElementById("subject").value,
//     message: document.getElementById("message").value,
//   };
//   emailjs
//     .send("service_3yvwauj", "template_0zgyr9o", emailDetails)
//     .then(alert("Message sent Successfully"));
// }


let isInitialized = false;

// Get all needed elements from the DOM
export function email() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm || isInitialized) return;

  const emailClient = window.emailjs;
  if (!emailClient) {
    console.error('EmailJS did not load. Check the EmailJS CDN script or network connection.');
    window.addEventListener('load', email, { once: true });
    return;
  }

const submitBtn = document.getElementById('submit-btn')
const fnameInput = document.getElementById('fname');
const lnameInput = document.getElementById('lname');
const emailInput = document.getElementById('email');
const emailSubject = document.getElementById('subject');
const messageInput = document.getElementById('message');

// Get needed data from EmailJS
const publicKey = "zQ8Ivg2boi-EQjem-";
const serviceID = "service_4u6ji3t";
const templateID = "template_0zgyr9o"; 

// Initialize EmailJS with Public Key
emailClient.init(publicKey);
isInitialized = true;

// Addsubmit event to the form
contactForm.addEventListener('submit', e =>{
  // prevent form default behaviour
  e.preventDefault();
  // Change button text and disable it
  submitBtn.innerText = "Just a Moment...";
  submitBtn.disabled = true;
  
  // Get all input value fields
  const inputFields = {
    name: `${fnameInput.value} ${lnameInput.value}`,
    email: emailInput.value,
    subject: emailSubject.value,
    message: messageInput.value
  }
  
  // Send the email
  emailClient.send(serviceID, templateID, inputFields)
  .then(() => {
    // Change button Text
    submitBtn.innerText = "Message sent Successfully";
    
    // Reset button after 3 seconds
    setTimeout(() => {
      submitBtn.innerText = "Submit";
      submitBtn.disabled = false;
    }, 3000);
    
    // Clear out all input fields
    fnameInput.value = "";
    lnameInput.value = "";
    emailInput.value = "";
    messageInput.value = "";
  }, (error) =>{
    // console.log error
    console.log(error);
    // Change button Text
    submitBtn.innerText = "Something went wrong";
    submitBtn.disabled = false;
    
    // Reset button after 3 seconds
    setTimeout(() => {
      submitBtn.innerText = "Submit";
    }, 3000);
  });
});
}
