import { IGovView } from '@/components/igov/IGovView';
import { MinimalViewGate } from '@/components/shared/MinimalViewGate';

export default function IGovPage() {
  return (
    <MinimalViewGate moduleName="i-Government">
      <IGovView />
    </MinimalViewGate>
  );
}
