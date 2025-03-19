import { FileConverterPage } from "@/components/dashboard/pages/FileConverterPage";

export const metadata = {
  title: "Merge PDFs | File Manager",
  description: "Combine multiple PDF files into one document",
};

export default function PDFMerger() {
  return <FileConverterPage defaultConversion="merge-pdfs" />;
} 