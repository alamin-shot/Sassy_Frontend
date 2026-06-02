// frontend/src/app/(user)/settings/appearance/page.tsx
import AppearanceToggle from "@/components/user/settings/appearance-toggle";

export default function AppearancePage() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Appearance</h2>
      <AppearanceToggle />
    </div>
  );
}
