import SettingsForm from "./components/SettingsForm.jsx";
import "./App.css";

export default function App() {
  const handleSave = async (values) => {
    // Replace with an API call once the Express backend is wired up.
    await new Promise((resolve) => setTimeout(resolve, 600));
    console.log("Saved settings:", values);
  };

  return (
    <main className="app">
      <header className="app__header">
        <h1>Settings</h1>
        <p>Manage your profile and application preferences.</p>
      </header>
      <SettingsForm onSave={handleSave} />
    </main>
  );
}
