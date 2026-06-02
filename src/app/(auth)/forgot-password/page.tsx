// frontend/src/app/(auth)/forgot-password/page.tsx
import AuthCardWrapper from "@/components/auth/auth-card";
import ForgotPasswordForm from "@/components/auth/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <AuthCardWrapper
      title="Forgot password?"
      description="We'll send you a reset link"
      variant="forgot"
    >
      <ForgotPasswordForm />
    </AuthCardWrapper>
  );
}
