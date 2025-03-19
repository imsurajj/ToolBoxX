import { FileConverterPage } from "@/components/dashboard/pages/FileConverterPage";

export const metadata = {
  title: "Extract PDF Pages | File Manager",
  description: "Extract specific pages from PDF documents",
};

export default function PDFExtractor() {
  return <FileConverterPage defaultConversion="extract-pdf-pages" />;
} 