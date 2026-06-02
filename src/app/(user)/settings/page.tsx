// frontend/src/app/(user)/settings/page.tsx
import Link from "next/link";

const links = [
  { href: "/settings/profile", label: "Profile" },
  { href: "/settings/security", label: "Security" },
  { href: "/settings/appearance", label: "Appearance" },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-xl border p-6 hover:bg-muted/50 transition-colors"
          >
            <h3 className="font-semibold">{link.label}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
