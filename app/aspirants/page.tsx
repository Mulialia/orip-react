import { AspirantsDirectoryView } from '@/components/aspirants/AspirantsDirectoryView';
import { MinimalViewGate } from '@/components/shared/MinimalViewGate';

export default function AspirantsPage() {
  return (
    <MinimalViewGate moduleName="Aspirants Directory">
      <AspirantsDirectoryView />
    </MinimalViewGate>
  );
}
