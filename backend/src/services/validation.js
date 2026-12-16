const clean = (v) =>
  typeof v === 'string'
    ? // eslint-disable-next-line no-control-regex
      v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim()
    : '';

export function validateContact(body = {}) {
  const value = {
    name: clean(body.name),
    restaurant_name: clean(body.restaurant_name),
    phone: clean(body.phone),
    message: clean(body.message),
  };
  const errors = {};
  if (value.name.length < 2) errors.name = 'Please enter your name (at least 2 characters).';
  else if (value.name.length > 100) errors.name = 'Name must be 100 characters or fewer.';

  if (value.restaurant_name.length < 2) errors.restaurant_name = 'Please enter your restaurant name.';
  else if (value.restaurant_name.length > 120) errors.restaurant_name = 'Restaurant name must be 120 characters or fewer.';

  const digits = value.phone.replace(/\D/g, '');
  if (!value.phone) errors.phone = 'Please enter a phone or WhatsApp number.';
  else if (!/^[+()\d][\d\s().+-]*$/.test(value.phone) || digits.length < 7 || digits.length > 15 || value.phone.length > 30)
    errors.phone = 'Please enter a valid phone number (7–15 digits).';

  if (value.message.length < 10) errors.message = 'Please tell us a little more (at least 10 characters).';
  else if (value.message.length > 2000) errors.message = 'Message must be 2000 characters or fewer.';

  return { value, errors, valid: Object.keys(errors).length === 0 };
}

export function validateLogin(body = {}) {
  const email = clean(body.email).toLowerCase();
  const password = typeof body.password === 'string' ? body.password : '';
  const errors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) errors.email = 'Enter a valid email.';
  if (!password || password.length > 200) errors.password = 'Enter your password.';
  return { value: { email, password }, errors, valid: Object.keys(errors).length === 0 };
}
