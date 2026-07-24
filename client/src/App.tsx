import SettingsForm from "./components/SettingsForm";
import type { SettingsFormValues } from "./schemas/settingsSchema";

export default function App() {
  const handleSave = async (values: SettingsFormValues) => {
    console.log("Settings saved:", values);
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <SettingsForm onSave={handleSave} />
    </main>
  );
}
