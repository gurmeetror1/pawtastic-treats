import ContactForm from "../components/ContactForm";
import "../styles/Contact.css";

function Contact() {
  return (
    <div className="page-container">
      <h1>Contact Us</h1>
      <p>Fill out the form below to send us a message.</p>
      <ContactForm />
    </div>
  );
}

export default Contact;