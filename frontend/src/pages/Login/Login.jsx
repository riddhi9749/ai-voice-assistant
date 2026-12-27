import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { FormError } from '@/components/common/FormError';
import { PasswordField } from '@/components/common/PasswordField';
import { TextField } from '@/components/common/TextField';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { AuthLayout } from '@/layouts/AuthLayout';
import { PATHS } from '@/routes/paths';
import { authService } from '@/services/authService';
import { emailRules } from '@/utils/validation';

export default function Login() {
  useDocumentTitle('Log in');
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { email: '', password: '' } });
  const login = useMutation({
    mutationFn: authService.login,
    onSuccess: () => navigate(PATHS.dashboard),
  });

  return (
    <AuthLayout
      title="Welcome back"
      description="Log in to see your saved schemes and past questions."
      footer={
        <>
          New here?{' '}
          <Link to={PATHS.register} className="link">
            Create an account
          </Link>
        </>
      }
    >
      <form noValidate onSubmit={handleSubmit((values) => login.mutate(values))} className="space-y-5">
        <FormError message={login.error?.message} />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email}
          registration={register('email', emailRules)}
        />
        <PasswordField
          label="Password"
          autoComplete="current-password"
          error={errors.password}
          registration={register('password', { required: 'Enter your password' })}
        />
        <Button type="submit" size="lg" disabled={login.isPending} className="w-full">
          {login.isPending ? 'Logging in…' : 'Log in'}
        </Button>
      </form>
    </AuthLayout>
  );
}
