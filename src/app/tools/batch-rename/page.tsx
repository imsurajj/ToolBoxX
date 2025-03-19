import { BatchProcessingPage } from "@/components/dashboard/pages/BatchProcessingPage";

export const metadata = {
  title: "Batch Rename | File Manager",
  description: "Rename multiple files at once with patterns",
};

export default function BatchRename() {
  return <BatchProcessingPage defaultAction="rename" />;
} 