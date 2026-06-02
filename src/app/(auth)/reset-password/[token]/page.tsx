// frontend/src/app/(auth)/reset-password/[token]/page.tsx
import AuthCardWrapper from "@/components/auth/auth-card";
import ResetPasswordForm from "@/components/auth/reset-password-form";

export default function ResetPasswordPage() {
  return (
    <AuthCardWrapper
      title="Set new password"
      description="Enter your new password below"
      variant="forgot"
    >
      <ResetPasswordForm />
    </AuthCardWrapper>
  );
}
