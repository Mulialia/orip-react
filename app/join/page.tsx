import { JoinWizardView } from '@/components/join/JoinWizardView';
import { MinimalViewGate } from '@/components/shared/MinimalViewGate';

export default function JoinPage() {
  return (
    <MinimalViewGate moduleName="Join & Login">
      <JoinWizardView />
    </MinimalViewGate>
  );
}
