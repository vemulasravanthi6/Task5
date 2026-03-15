document.getElementById('quizform').addEventListener('submit', function(event) {
  event.preventDefault();

  let name = document.getElementById('name').value;
  let email = document.getElementById('email').value;
  let phone = document.getElementById('number').value;
  let password = document.getElementById('password').value;
  let conformPassword = document.getElementById('conform').value;
  let formMsg = document.getElementById('formMsg');

  // Validation
  if (name === '' || email === '' || phone === '' || password === '' || conformPassword === '') {
    formMsg.innerHTML = 'Please fill all fields';
    formMsg.style.color = 'red';
    return;
  }

  if (!/^[a-zA-Z ]+$/.test(name)) {
    formMsg.innerHTML = 'Invalid name';
    formMsg.style.color = 'red';
    return;
  }

  if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
    formMsg.innerHTML = 'Invalid email';
    formMsg.style.color = 'red';
    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    formMsg.innerHTML = 'Invalid phone number';
    formMsg.style.color = 'red';
    return;
  }

  if (password.length < 8) {
    formMsg.innerHTML = 'Password should be at least 8 characters';
    formMsg.style.color = 'red';
    return;
  }

  if (password !== conformPassword) {
    formMsg.innerHTML = 'Passwords do not match';
    formMsg.style.color = 'red';
    return;
  }
  // Store user data in localStorage
  let users = JSON.parse(localStorage.getItem('users')) || [];
  users.push({ name, email, phone, password });
  localStorage.setItem('users', JSON.stringify(users));

  // If all validations pass, redirect to next page
  window.location.href = 'C:/Users/Vemula sravanthi/OneDrive/Desktop/Task5/3.html';
});