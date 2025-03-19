import { FileConverterPage } from "@/components/dashboard/pages/FileConverterPage";

export const metadata = {
  title: "Image to PDF Converter | File Manager",
  description: "Convert images to PDF documents easily",
};

export default function ImageToPDFConverter() {
  return <FileConverterPage defaultConversion="image-to-pdf" />;
} 