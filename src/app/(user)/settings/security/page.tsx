// frontend/src/app/(user)/settings/security/page.tsx
import PasswordForm from "@/components/user/settings/password-form";

export default function SecurityPage() {
  return (
    <div className="max-w-md space-y-6">
      <h2 className="text-xl font-bold">Security</h2>
      <PasswordForm />
    </div>
  );
}
