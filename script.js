const form = document.getElementById('contact');
const status = document.getElementById('status');
const fields = [...form.querySelectorAll('input, textarea')];
form.noValidate = true;

function check(field) {
  const value = field.value.trim();
  const label = field.name;
  let message = '';
  if (!value) message = `Enter your ${label}.`;
  else if (field.type === 'email' && field.validity.typeMismatch) message = 'Enter an email like name@example.com.';
  else if (label === 'message' && value.length < 10) message = 'Write at least 10 characters.';
  field.setAttribute('aria-invalid', String(Boolean(message)));
  document.getElementById(`${field.id}-error`).textContent = message;
  return !message;
}

fields.forEach(f => f.addEventListener('input', () => {
  if (f.getAttribute('aria-invalid') === 'true') check(f);
}));

form.addEventListener('submit', event => {
  event.preventDefault();
  const invalid = fields.filter(f => !check(f));
  if (invalid.length) {
    status.textContent = `Please fix ${invalid.length} field(s).`;
    invalid[0].focus();
    return;
  }
  status.textContent = 'Your message passed the checks. This demo does not send it.';
});
