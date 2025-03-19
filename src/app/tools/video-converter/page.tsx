import { FileConverterPage } from "@/components/dashboard/pages/FileConverterPage";

export const metadata = {
  title: "Video Converter | File Manager",
  description: "Convert video files to MP4 format easily",
};

export default function VideoConverter() {
  return <FileConverterPage defaultConversion="video-to-mp4" />;
} 