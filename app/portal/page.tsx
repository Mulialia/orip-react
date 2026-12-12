import { PortalView } from '@/components/portal/PortalView';
import { MinimalViewGate } from '@/components/shared/MinimalViewGate';

export default async function PortalPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const sp = await searchParams;
  const tab =
    sp.tab === 'qualify' || sp.tab === 'campaign' || sp.tab === 'constellations'
      ? sp.tab
      : 'dashboard';
  return (
    <MinimalViewGate moduleName="Member & Candidate Portal">
      <PortalView key={tab} initialTab={tab} />
    </MinimalViewGate>
  );
}
