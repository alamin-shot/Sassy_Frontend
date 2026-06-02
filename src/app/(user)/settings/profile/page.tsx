// frontend/src/app/(user)/settings/profile/page.tsx
import ProfileForm from "@/components/user/settings/profile-form";

export default function ProfilePage() {
  return (
    <div className="max-w-md space-y-6">
      <h2 className="text-xl font-bold">Profile</h2>
      <ProfileForm />
    </div>
  );
}
