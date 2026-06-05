import AuthCardWrapper from "@/components/auth/auth-card";
import RegisterForm from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <AuthCardWrapper
      title="Create an account"
      description="Start your journey with us"
      variant="register"
    >
      <RegisterForm />
    </AuthCardWrapper>
  );
}
