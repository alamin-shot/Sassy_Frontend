import AuthCardWrapper from "@/components/auth/auth-card";
import LoginForm from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <AuthCardWrapper
      title="Welcome back"
      description="Sign in to your account"
      variant="login"
    >
      <LoginForm />
    </AuthCardWrapper>
  );
}
