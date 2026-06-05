// File: ContactForm.jsx
// Description: Contact form component for user inquiries
// Function: ContactForm component definition
function ContactForm() {
  // Render: component JSX structure
  return (
    <form className="contact-form">
      <div className="form-grid">
        <label>
          Name
          <input type="text" placeholder="Your full name" />
        </label>
        <label>
          Email
          <input type="email" placeholder="you@example.com" />
        </label>
        <label>
          Phone
          <input type="tel" placeholder="(555) 123-4567" />
        </label>
        <label>
          Subject
          <input type="text" placeholder="Subject" />
        </label>
      </div>
      <label>
        Message
        <textarea placeholder="Write your message here" rows="5" />
      </label>
      <button type="submit" className="button button-primary">
        Send Message
      </button>
    </form>
  );
}

export default ContactForm;
