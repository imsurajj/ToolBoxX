import { FileConverterPage } from "@/components/dashboard/pages/FileConverterPage";

export const metadata = {
  title: "PDF to Image Converter | File Manager",
  description: "Convert PDF files to images easily",
};

export default function PDFToImageConverter() {
  return <FileConverterPage defaultConversion="pdf-to-image" />;
} 