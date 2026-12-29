import { Button } from '@/components/common/Button';
import { PageHeader } from '@/components/common/PageHeader';
import { Loading } from '@/components/Loading/Loading';
import { useAuth } from '@/hooks/useAuth';

export function LoadingScreen() {
  const { status, retry, logout } = useAuth();

  if (status !== 'error') return <Loading label="Checking your account" />;

  return (
    <div role="alert" className="min-h-[100svh]">
      <PageHeader
        title="We could not load your account"
        description="Check your connection and try again in a few minutes."
      >
        <Button onClick={() => retry()}>Try again</Button>
        <Button variant="secondary" onClick={logout}>
          Log out
        </Button>
      </PageHeader>
    </div>
  );
}
