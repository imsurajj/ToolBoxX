"use client";

import { FileText, File, Image as ImageIcon, Video, Music } from "lucide-react";
import Image from 'next/image';

interface FilePreviewProps {
  file: {
    id: string;
    name: string;
    type: string;
    size: number;
    url: string;
  };
}

export default function FilePreview({ file }: FilePreviewProps) {
  const getFileExtension = (filename: string) => {
    return filename.slice(((filename.lastIndexOf(".") - 1) >>> 0) + 2);
  };

  const renderPreview = () => {
    const extension = getFileExtension(file.name).toLowerCase();
    
    // Image preview
    if (file.type === "image" || ["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(extension)) {
      return (
        <div className="flex items-center justify-center h-full">
          <Image
            src={file.url}
            alt={file.name}
            width={800}
            height={600}
            className="max-h-[70vh] w-auto object-contain"
          />
        </div>
      );
    }
    
    // Video preview
    if (file.type === "video" || ["mp4", "webm", "ogg"].includes(extension)) {
      return (
        <div className="flex justify-center">
          <video 
            src={file.url} 
            controls 
            className="max-w-full max-h-[60vh] rounded-md"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      );
    }
    
    // Audio preview
    if (file.type === "audio" || ["mp3", "wav", "ogg"].includes(extension)) {
      return (
        <div className="flex justify-center p-8">
          <div className="text-center">
            <Music className="h-16 w-16 mx-auto text-primary" />
            <p className="mt-4 font-medium">{file.name}</p>
            <audio 
              src={file.url} 
              controls 
              className="mt-4 w-full"
            >
              Your browser does not support the audio tag.
            </audio>
          </div>
        </div>
      );
    }
    
    // PDF preview (would use iframe or PDF.js in a real app)
    if (extension === "pdf") {
      return (
        <div className="flex justify-center p-8">
          <div className="text-center">
            <FileText className="h-16 w-16 mx-auto text-red-500" />
            <p className="mt-4 font-medium">{file.name}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              PDF preview is not available in this demo.
            </p>
          </div>
        </div>
      );
    }
    
    // Default file preview (no preview available)
    return (
      <div className="flex justify-center p-8">
        <div className="text-center">
          {getFileIcon(file.type, extension)}
          <p className="mt-4 font-medium">{file.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Preview not available for this file type.
          </p>
        </div>
      </div>
    );
  };
  
  const getFileIcon = (type: string, extension: string) => {
    switch (type) {
      case 'image':
        return <ImageIcon className="h-16 w-16 mx-auto text-blue-500" />;
      case 'document':
        return <FileText className="h-16 w-16 mx-auto text-green-500" />;
      case 'video':
        return <Video className="h-16 w-16 mx-auto text-purple-500" />;
      case 'audio':
        return <Music className="h-16 w-16 mx-auto text-yellow-500" />;
      default:
        // Try to determine by extension
        if (['doc', 'docx', 'txt', 'rtf'].includes(extension)) {
          return <FileText className="h-16 w-16 mx-auto text-blue-500" />;
        }
        return <File className="h-16 w-16 mx-auto text-gray-500" />;
    }
  };

  return (
    <div className="w-full">
      {renderPreview()}
      
      <div className="mt-4 p-4 bg-muted/30 rounded-md">
        <h4 className="font-medium">File Information</h4>
        <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
          <div>
            <span className="text-muted-foreground">Name:</span> {file.name}
          </div>
          <div>
            <span className="text-muted-foreground">Type:</span> {file.type}
          </div>
          <div>
            <span className="text-muted-foreground">Size:</span> {formatFileSize(file.size)}
          </div>
          <div>
            <span className="text-muted-foreground">Extension:</span> {getFileExtension(file.name)}
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function to format file size
function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
} 