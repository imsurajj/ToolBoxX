import { FileConverterPage } from "@/components/dashboard/pages/FileConverterPage";

export const metadata = {
  title: "Audio Converter | File Manager",
  description: "Convert audio files to MP3 format easily",
};

export default function AudioConverter() {
  return <FileConverterPage defaultConversion="audio-to-mp3" />;
} 