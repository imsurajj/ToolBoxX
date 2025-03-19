import { BatchProcessingPage } from "@/components/dashboard/pages/BatchProcessingPage";

export const metadata = {
  title: "Batch Resize | File Manager",
  description: "Resize multiple images at once",
};

export default function BatchResize() {
  return <BatchProcessingPage defaultAction="resize" />;
} 