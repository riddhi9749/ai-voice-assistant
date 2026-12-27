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
import { LANGUAGES } from '@/utils/constants';
import { emailRules, newPasswordRules } from '@/utils/validation';

export default function Register() {
  useDocumentTitle('Create an account');
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { name: '', email: '', language: 'en', password: '' } });
  const createAccount = useMutation({
    mutationFn: authService.register,
    onSuccess: () => navigate(PATHS.dashboard),
  });

  return (
    <AuthLayout
      title="Create an account"
      description="Keep your saved schemes and answers in one place."
      footer={
        <>
          Already have an account?{' '}
          <Link to={PATHS.login} className="link">
            Log in
          </Link>
        </>
      }
    >
      <form noValidate onSubmit={handleSubmit((values) => createAccount.mutate(values))} className="space-y-5">
        <FormError message={createAccount.error?.message} />
        <TextField
          label="Full name"
          autoComplete="name"
          error={errors.name}
          registration={register('name', {
            validate: (value) => value.trim().length >= 2 || 'Enter your full name',
          })}
        />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email}
          registration={register('email', emailRules)}
        />
        <fieldset>
          <legend className="mb-1.5 font-medium text-gray-900 dark:text-white">Preferred language</legend>
          <div className="grid grid-cols-3 gap-2">
            {LANGUAGES.map(({ code, nativeLabel }) => (
              <label key={code} lang={code} className="cursor-pointer">
                <input type="radio" value={code} className="peer sr-only" {...register('language')} />
                <span className="grid min-h-12 place-items-center rounded-2xl border border-gray-300 bg-white font-medium leading-none text-gray-700 transition-colors hover:border-gray-400 peer-checked:border-blue-700 peer-checked:bg-blue-50 peer-checked:text-blue-800 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-600 dark:border-gray-700 dark:bg-gray-950/60 dark:text-gray-300 dark:hover:border-gray-500 dark:peer-checked:border-blue-400 dark:peer-checked:bg-blue-950 dark:peer-checked:text-white">
                  {nativeLabel}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <PasswordField
          label="Password"
          autoComplete="new-password"
          hint="At least 8 characters, with a letter and a number"
          error={errors.password}
          registration={register('password', newPasswordRules)}
        />
        <Button type="submit" size="lg" disabled={createAccount.isPending} className="w-full">
          {createAccount.isPending ? 'Creating account…' : 'Create account'}
        </Button>
      </form>
    </AuthLayout>
  );
}
