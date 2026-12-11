// All JavaScript for this lab work lives in this file (assets/js/custom.js).

document.addEventListener('DOMContentLoaded', function () {

  // ---------- Contact form ----------
  const form = document.getElementById('contactForm');
  const fields = form.querySelectorAll('input');
  const phone = document.getElementById('phone');
  const submitBtn = document.getElementById('submitBtn');
  const clearBtn = document.getElementById('clearBtn');
  const result = document.getElementById('result');


  // Complementary task 2: format the phone number while the user types (+370 6xx xxxxx)
  function formatPhone() {
    let digits = phone.value.replace(/\D/g, '');   // keep digits only
    if (digits.startsWith('370')) {
      digits = digits.slice(3);                    // "+370" is added automatically below
    }
    digits = digits.slice(0, 8);                   // 8 digits after +370 (limits the length)

    let text = '';
    if (digits.length > 0) text = '+370 ' + digits.slice(0, 3);   // +370 6xx
    if (digits.length > 3) text += ' ' + digits.slice(3);         // +370 6xx xxxxx
    phone.value = text;
  }


  // Complementary task 1: returns an error message for one field, or '' if the value is valid
  function getError(input) {
    const value = input.value.trim();

    if (value === '') return 'This field is required.';

    if (input.name === 'firstName' || input.name === 'lastName') {
      if (!/^\p{L}+$/u.test(value)) return 'Use letters only.';
    }
    if (input.name === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address.';
    }
    if (input.name === 'phone') {
      if (!/^\+370 6\d{2} \d{5}$/.test(value)) return 'Use the format +370 6xx xxxxx.';
    }
    if (input.name.startsWith('rating')) {
      if (!/^\d+$/.test(value) || Number(value) < 1 || Number(value) > 10) {
        return 'Enter a number from 1 to 10.';
      }
    }
    return '';
  }


  // Complementary task 1f: red outline on the input + error message below it
  function showError(input, message) {
    input.classList.toggle('invalid', message !== '');
    input.nextElementSibling.textContent = message;    // the .field-error div under the input
  }


  // Task 6 + complementary task 1e: the button stays disabled while any field has an error
  function updateSubmitButton() {
    const hasError = [...fields].some(input => getError(input) !== '');
    submitBtn.disabled = hasError;
  }


  // Adds one line of text to the result area below the form
  function addLine(text, className) {
    const p = document.createElement('p');
    p.textContent = text;                              // textContent keeps user input safe
    if (className) p.className = className;
    result.appendChild(p);
  }


  // Real-time validation: runs when the user types in a field or leaves it
  fields.forEach(function (input) {
    input.addEventListener('input', function () {
      if (input === phone) formatPhone();
      showError(input, getError(input));
      updateSubmitButton();
    });

    input.addEventListener('blur', function () {
      showError(input, getError(input));
    });
  });


  // Task 4 and 5: handle the submit
  form.addEventListener('submit', function (event) {
    event.preventDefault();                            // 4a: do not reload the page

    // 4b: collect all values in an object
    const data = {
      firstName: form.elements.firstName.value.trim(),
      lastName: form.elements.lastName.value.trim(),
      email: form.elements.email.value.trim(),
      phone: form.elements.phone.value,
      address: form.elements.address.value.trim(),
      rating1: Number(form.elements.rating1.value),
      rating2: Number(form.elements.rating2.value),
      rating3: Number(form.elements.rating3.value)
    };

    // 4c: print the object in the browser console
    console.log(data);

    // 4d: show the same values below the form
    const labels = {
      firstName: 'First name',
      lastName: 'Last name',
      email: 'Email',
      phone: 'Phone number',
      address: 'Address',
      rating1: 'Rating 1',
      rating2: 'Rating 2',
      rating3: 'Rating 3'
    };

    result.innerHTML = '';
    for (const key in data) {
      addLine(labels[key] + ': ' + data[key]);
    }

    // Task 5: average rating, format "First name Last name: average"
    const average = (data.rating1 + data.rating2 + data.rating3) / 3;
    addLine(data.firstName + ' ' + data.lastName + ': ' + average.toFixed(1), 'fw-bold');
  });


  // Complementary task 3: Clear button
  clearBtn.addEventListener('click', function () {
    form.reset();                                      // empties all fields
    fields.forEach(function (input) {
      showError(input, '');                            // removes red outlines and error messages
    });
    result.innerHTML = '';                             // removes the displayed data and the average
    updateSubmitButton();                              // the button is disabled again
  });


  updateSubmitButton();                                // the button starts disabled
});