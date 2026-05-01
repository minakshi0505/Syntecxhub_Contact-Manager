import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Contact Manager</h1>
      <ContactForm />
      <ContactList />
    </div>
  );
}

export default App;