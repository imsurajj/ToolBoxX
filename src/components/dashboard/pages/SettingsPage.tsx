import { PageHeader } from "@/components/shared/PageHeader";
import { PageWrapper } from "@/components/shared/PageWrapper";

export function SettingsPage() {
  return (
    <PageWrapper>
      <PageHeader
        title="Settings"
        description="Manage your account settings"
      />
      <div className="mt-8">
        {/* Add your settings content here */}
        <p>Settings page content will go here</p>
      </div>
    </PageWrapper>
  );
} 