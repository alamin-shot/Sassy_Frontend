import AuthCardWrapper from "@/components/auth/auth-card";
import ResetPasswordForm from "@/components/auth/reset-password-form";

export default function ResetPasswordPage() {
  return (
    <AuthCardWrapper
      title="Reset password"
      description="Create a new secure password"
      variant="forgot"
    >
      <ResetPasswordForm />
    </AuthCardWrapper>
  );
}
