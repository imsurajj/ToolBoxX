import { PageHeader } from "@/components/shared/PageHeader";
import { PageWrapper } from "@/components/shared/PageWrapper";

export function ArchivesPage() {
  return (
    <PageWrapper>
      <PageHeader
        title="Archives"
        description="Manage your archive files"
      />
      <div className="mt-8">
        {/* Add your archives content here */}
        <p>Archives page content will go here</p>
      </div>
    </PageWrapper>
  );
} 