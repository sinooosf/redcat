// Mirrors backend/src/services/validation.js so users get instant feedback.
export function validateContact(values) {
  const v = {
    name: (values.name || '').trim(),
    restaurant_name: (values.restaurant_name || '').trim(),
    phone: (values.phone || '').trim(),
    message: (values.message || '').trim(),
  };
  const errors = {};
  if (v.name.length < 2) errors.name = 'Please enter your name.';
  else if (v.name.length > 100) errors.name = 'Name is too long (max 100).';

  if (v.restaurant_name.length < 2) errors.restaurant_name = 'Please enter your restaurant name.';
  else if (v.restaurant_name.length > 120) errors.restaurant_name = 'Restaurant name is too long (max 120).';

  const digits = v.phone.replace(/\D/g, '');
  if (!v.phone) errors.phone = 'Please enter a phone or WhatsApp number.';
  else if (!/^[+()\d][\d\s().+-]*$/.test(v.phone) || digits.length < 7 || digits.length > 15 || v.phone.length > 30)
    errors.phone = 'Enter a valid number (7–15 digits).';

  if (v.message.length < 10) errors.message = 'Tell us a bit more (at least 10 characters).';
  else if (v.message.length > 2000) errors.message = 'Message is too long (max 2000).';

  return { values: v, errors, valid: Object.keys(errors).length === 0 };
}
