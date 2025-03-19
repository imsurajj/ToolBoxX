import { PageHeader } from "@/components/shared/PageHeader";
import { PageWrapper } from "@/components/shared/PageWrapper";

export function UploadPage() {
  return (
    <PageWrapper>
      <PageHeader
        title="Upload Files"
        description="Upload your files to manage and process them"
      />
      <div className="mt-8">
        {/* Add your upload content here */}
        <p>Upload page content will go here</p>
      </div>
    </PageWrapper>
  );
} 