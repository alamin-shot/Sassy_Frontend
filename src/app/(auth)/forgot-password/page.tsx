import AuthCardWrapper from "@/components/auth/auth-card";
import ForgotPasswordForm from "@/components/auth/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <AuthCardWrapper
      title="Forgot password?"
      description="Enter your email to reset password"
      variant="forgot"
    >
      <ForgotPasswordForm />
    </AuthCardWrapper>
  );
}
