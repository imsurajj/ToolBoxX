"use client";

import { useState } from "react";
import { File } from "@/lib/types";
import { useFiles } from "@/lib/context/FileContext";
import { 
  FileText, 
  FileImage, 
  FileVideo, 
  FileAudio, 
  FileArchive,
  MoreVertical, 
  Download, 
  Trash2, 
  Eye,
  Check,
  CheckCircle2
} from "lucide-react";
import Image from "next/image";

interface FileCardProps {
  file: File;
  isSelected?: boolean;
  onSelect?: () => void;
}

export function FileCard({ file, isSelected = false, onSelect }: FileCardProps) {
  const { deleteFile } = useFiles();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // Format date
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Toggle dropdown
  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  // Handle file preview
  const handlePreview = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowDropdown(false);
    setShowPreview(true);
  };

  // Handle file download
  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowDropdown(false);
    
    // Create a temporary anchor element
    const a = document.createElement('a');
    a.href = file.url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  // Handle file deletion
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowDropdown(false);
    deleteFile(file.id);
  };

  // Close preview modal
  const closePreview = () => {
    setShowPreview(false);
  };

  // Get file icon based on type
  const getFileIcon = () => {
    if (file.type.includes('image')) {
      return <FileImage className="h-8 w-8 text-blue-500" />;
    } else if (file.type.includes('video')) {
      return <FileVideo className="h-8 w-8 text-purple-500" />;
    } else if (file.type.includes('audio')) {
      return <FileAudio className="h-8 w-8 text-green-500" />;
    } else if (
      file.type.includes('zip') || 
      file.type.includes('rar') || 
      file.type.includes('tar') || 
      file.type.includes('gz')
    ) {
      return <FileArchive className="h-8 w-8 text-yellow-500" />;
    } else {
      return <FileText className="h-8 w-8 text-gray-500" />;
    }
  };

  // Get file preview content
  const getPreviewContent = () => {
    if (file.type.includes('image')) {
      return (
        <div className="flex items-center justify-center h-full">
          <Image 
            src={file.url} 
            alt={file.name} 
            width={500} 
            height={300} 
            className="max-h-[70vh] w-auto object-contain" 
          />
        </div>
      );
    } else if (file.type.includes('video')) {
      return (
        <div className="flex items-center justify-center h-full">
          <video 
            src={file.url} 
            controls 
            className="max-h-[70vh] max-w-full" 
          />
        </div>
      );
    } else if (file.type.includes('audio')) {
      return (
        <div className="flex items-center justify-center h-full">
          <audio 
            src={file.url} 
            controls 
            className="w-full" 
          />
        </div>
      );
    } else if (file.type.includes('pdf')) {
      return (
        <div className="flex items-center justify-center h-full">
          <iframe 
            src={file.url} 
            className="w-full h-[70vh]" 
            title={file.name} 
          />
        </div>
      );
    } else {
      return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
          {getFileIcon()}
          <p className="mt-4 text-lg font-medium">{file.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Preview not available for this file type. Please download the file to view it.
          </p>
          <button
            className="mt-4 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            onClick={handleDownload}
          >
            <Download className="mr-2 h-4 w-4" />
            Download
          </button>
        </div>
      );
    }
  };

  return (
    <div 
      className={`relative group rounded-lg border bg-card p-4 transition-all hover:shadow-md ${
        isSelected ? 'ring-2 ring-primary' : ''
      }`}
      onClick={() => onSelect && onSelect()}
    >
      {/* Selection indicator */}
      {onSelect && (
        <div 
          className={`absolute top-2 right-2 h-5 w-5 rounded-full border ${
            isSelected 
              ? 'bg-primary border-primary text-primary-foreground' 
              : 'bg-background border-input'
          } flex items-center justify-center z-10`}
        >
          {isSelected && <Check className="h-3 w-3" />}
        </div>
      )}

      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          {/* Thumbnail for images, icon for other files */}
          {file.type.includes('image') ? (
            <div className="relative h-12 w-12 overflow-hidden rounded-md">
              <Image 
                src={file.url} 
                alt={file.name} 
                fill 
                className="object-cover" 
              />
            </div>
          ) : (
            getFileIcon()
          )}
          
          <div>
            <h3 className="font-medium line-clamp-1" title={file.name}>
              {file.name}
            </h3>
            <p className="text-xs text-muted-foreground">
              {formatFileSize(file.size)} • {formatDate(file.uploadDate)}
            </p>
          </div>
        </div>
        
        <div className="relative">
          <button
            className="rounded-full p-1 hover:bg-secondary"
            onClick={(e) => {
              e.stopPropagation();
              toggleDropdown();
            }}
          >
            <MoreVertical className="h-4 w-4" />
          </button>
          
          {showDropdown && (
            <div 
              className="absolute right-0 top-full z-10 mt-1 w-48 rounded-md border bg-popover shadow-md"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-1">
                <button
                  className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground"
                  onClick={handlePreview}
                >
                  <Eye className="mr-2 h-4 w-4" />
                  Preview
                </button>
                <button
                  className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground"
                  onClick={handleDownload}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </button>
                <button
                  className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm text-red-500 hover:bg-red-100 dark:hover:bg-red-900"
                  onClick={handleDelete}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Preview Modal */}
      {showPreview && (
        <div 
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
          onClick={closePreview}
        >
          <div 
            className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-4xl translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg sm:rounded-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">{file.name}</h2>
              <button
                className="rounded-full p-1 hover:bg-secondary"
                onClick={closePreview}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                >
                  <path
                    d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z"
                    fill="currentColor"
                    fillRule="evenodd"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </button>
            </div>
            
            <div className="h-full max-h-[70vh] overflow-auto">
              {getPreviewContent()}
            </div>
            
            <div className="text-xs text-muted-foreground">
              Uploaded on {formatDate(file.uploadDate)} • {formatFileSize(file.size)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 