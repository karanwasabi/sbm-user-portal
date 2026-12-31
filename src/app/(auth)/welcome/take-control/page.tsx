import { WelcomeTakeControlView } from '@/components/enroll/welcome-take-control-view';

type PageProps = {
  searchParams: Promise<{ product?: string; session?: string; tier?: string }>;
};

export default async function WelcomeTakeControlPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const sessionId = params.session?.trim() ?? '';
  const takeControlTier = params.tier === '1' ? 1 : params.tier === '2' ? 2 : undefined;
  return <WelcomeTakeControlView sessionId={sessionId || undefined} takeControlTier={takeControlTier} />;
}
