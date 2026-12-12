import { AspirantProfileView } from '@/components/aspirants/AspirantProfileView';
import { MinimalViewGate } from '@/components/shared/MinimalViewGate';

export default async function AspirantDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <MinimalViewGate moduleName="Aspirant Profile">
      <AspirantProfileView slug={slug} />
    </MinimalViewGate>
  );
}
