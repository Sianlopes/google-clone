import React, { useState } from 'react';

const initialForm = {
  name: '',
  email: '',
  message: ''
};

function ContactForm({ onSuccess }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = 'Name is required';

    if (!form.email.trim()) {
      nextErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email';
    }

    if (!form.message.trim()) {
      nextErrors.message = 'Message is required';
    } else if (form.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      onSuccess('Form submitted successfully!');
      setForm(initialForm);
      setErrors({});
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section className="contact-card">
      <h3>Contact</h3>
      <form className="form-grid" onSubmit={handleSubmit} noValidate>
        <div>
          <input
            name="name"
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <div className="error">{errors.name}</div>}
        </div>

        <div>
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <div className="error">{errors.email}</div>}
        </div>

        <div>
          <textarea
            name="message"
            rows="4"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message && <div className="error">{errors.message}</div>}
        </div>

        <button type="submit">Send</button>
      </form>
    </section>
  );
}

export default ContactForm;
