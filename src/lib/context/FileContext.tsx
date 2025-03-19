"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from "react";

export interface FileItem {
  id: string;
  name: string;
  type: string;
  size: number;
  lastModified: Date;
  uploadDate: string | number | Date;
  url: string;
  file?: File; // Original file object
}

interface FileContextType {
  files: FileItem[];
  addFiles: (newFiles: File[]) => void;
  deleteFile: (id: string) => void;
  clearFiles: () => void;
}

const FileContext = createContext<FileContextType | undefined>(undefined);

export function FileProvider({ children }: { children: ReactNode }) {
  const [files, setFiles] = useState<FileItem[]>([]);

  // Generate a URL for a file
  const generateFileUrl = (file: File): string => {
    return URL.createObjectURL(file);
  };

  // Determine file type based on MIME type
  const getFileType = (file: File): string => {
    const mimeType = file.type;
    
    if (mimeType.startsWith("image/")) return "image";
    if (mimeType.startsWith("video/")) return "video";
    if (mimeType.startsWith("audio/")) return "audio";
    if (
      mimeType === "application/pdf" ||
      mimeType === "application/msword" ||
      mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      mimeType === "text/plain"
    ) {
      return "document";
    }
    if (
      mimeType === "application/zip" ||
      mimeType === "application/x-rar-compressed" ||
      mimeType === "application/x-7z-compressed"
    ) {
      return "archive";
    }
    
    return "other";
  };

  // Add new files
  const addFiles = (newFiles: File[]) => {
    const newFileItems: FileItem[] = newFiles.map((file) => {
      const url = generateFileUrl(file);
      
      return {
        id: `file-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: file.name,
        type: getFileType(file),
        size: file.size,
        lastModified: new Date(file.lastModified),
        uploadDate: new Date(file.lastModified),
        url,
        file,
      };
    });
    
    setFiles((prevFiles) => [...prevFiles, ...newFileItems]);
  };

  // Delete a file
  const deleteFile = (id: string) => {
    setFiles((prevFiles) => {
      const fileToDelete = prevFiles.find(file => file.id === id);
      
      // Revoke object URL to prevent memory leaks
      if (fileToDelete && fileToDelete.url.startsWith("blob:")) {
        URL.revokeObjectURL(fileToDelete.url);
      }
      
      return prevFiles.filter((file) => file.id !== id);
    });
  };

  // Clear all files
  const clearFiles = () => {
    // Revoke all object URLs to prevent memory leaks
    files.forEach(file => {
      if (file.url.startsWith("blob:")) {
        URL.revokeObjectURL(file.url);
      }
    });
    
    setFiles([]);
  };

  // Clean up object URLs when component unmounts
  useEffect(() => {
    return () => {
      files.forEach(file => {
        if (file.url.startsWith("blob:")) {
          URL.revokeObjectURL(file.url);
        }
      });
    };
  }, [files]);

  useEffect(() => {
    localStorage.setItem('files', JSON.stringify(files));
  }, [files]);

  return (
    <FileContext.Provider value={{ files, addFiles, deleteFile, clearFiles }}>
      {children}
    </FileContext.Provider>
  );
}

export function useFiles() {
  const context = useContext(FileContext);
  
  if (context === undefined) {
    throw new Error("useFiles must be used within a FileProvider");
  }
  
  return context;
} 