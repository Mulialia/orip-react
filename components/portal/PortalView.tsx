'use client';

import React, { useState } from 'react';
import {
  Briefcase,
  CheckSquare,
  LayoutDashboard,
  Network,
} from 'lucide-react';
import { PortalDashboardTab } from './PortalDashboardTab';
import { QualifyTab } from './QualifyTab';
import { CampaignWorkspaceTab } from './CampaignWorkspaceTab';
import { ConstellationsTab } from './ConstellationsTab';

type PortalSection = 'dashboard' | 'qualify' | 'campaign' | 'constellations';

export function PortalView({ initialTab = 'dashboard' }: { initialTab?: PortalSection }) {
  const [activeTab, setActiveTab] = useState<PortalSection>(initialTab);

  const sidebarItems: Array<{
    id: PortalSection;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'dashboard', label: 'Member Dashboard', icon: LayoutDashboard },
    { id: 'qualify', label: 'Qualify (Q1–Q4)', icon: CheckSquare },
    { id: 'campaign', label: 'Campaign Workspace', icon: Briefcase },
    { id: 'constellations', label: 'Constellations & Needs', icon: Network },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Portal Sidebar Matching Mockup Green Sidebar */}
        <aside className="lg:col-span-3 rounded-2xl bg-[#004D00] text-white overflow-hidden">
          <div className="p-5 border-b border-white/15">
            <p className="text-[11px] font-semibold text-[#7BCB7E]">AUTHENTICATED PORTAL</p>
            <h1 className="font-display text-xl font-bold mt-0.5">Member & Candidate Hub</h1>
          </div>
          <nav aria-label="Portal workspace sections" className="p-2 grid grid-cols-2 lg:flex lg:flex-col gap-1.5">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`min-h-[44px] px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm font-semibold flex items-center gap-2 leading-tight lg:whitespace-nowrap transition-colors cursor-pointer ${
                    active ? 'bg-white text-[#004D00]' : 'text-neutral-100 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="lg:col-span-9">
          {activeTab === 'dashboard' && <PortalDashboardTab onSwitchTab={setActiveTab} />}
          {activeTab === 'qualify' && <QualifyTab />}
          {activeTab === 'campaign' && <CampaignWorkspaceTab />}
          {activeTab === 'constellations' && <ConstellationsTab />}
        </div>
      </div>
    </div>
  );
}
