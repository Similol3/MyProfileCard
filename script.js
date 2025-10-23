const form = document.getElementById('contactForm');
const success = document.getElementById('success');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  // Clear old errors
  document.querySelectorAll('.error').forEach(el => el.textContent = '');

  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const subject = document.getElementById('subject');
  const message = document.getElementById('message');

  let valid = true;

  if (!name.value.trim()) {
    document.getElementById('error-name').textContent = 'Please enter your name';
    valid = false;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!emailPattern.test(email.value)) {
    document.getElementById('error-email').textContent = 'Please enter a valid email';
    valid = false;
  }

  if (!subject.value.trim()) {
    document.getElementById('error-subject').textContent = 'Please enter a subject';
    valid = false;
  }

  if (message.value.trim().length < 10) {
    document.getElementById('error-message').textContent = 'Message must be at least 10 characters';
    valid = false;
  }

  if (valid) {
    success.textContent = '✅ Message sent successfully!';
    form.reset();
  } else {
    success.textContent = '';
  }
});
