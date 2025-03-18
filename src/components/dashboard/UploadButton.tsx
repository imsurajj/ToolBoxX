"use client";

import { useState, useRef } from "react";
import { useFiles } from "@/lib/context/FileContext";
import { Upload, Check, X } from "lucide-react";

export function UploadButton() {
  const { addFile } = useFiles();
  const [isUploading, setIsUploading] = useState(false);
  const [notification, setNotification] = useState<{
    show: boolean;
    message: string;
    type: "success" | "error";
  }>({ show: false, message: "", type: "success" });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    const fileCount = files.length;

    try {
      // Process each file
      Array.from(files).forEach((file) => {
        // Create a URL for the file
        const fileUrl = URL.createObjectURL(file);

        // Add the file to the context
        addFile({
          id: crypto.randomUUID(),
          name: file.name,
          type: file.type,
          size: file.size,
          uploadDate: new Date().toISOString(),
          url: fileUrl,
        });
      });

      // Show success notification
      setNotification({
        show: true,
        message: `Successfully uploaded ${fileCount} ${fileCount === 1 ? 'file' : 'files'}`,
        type: "success",
      });

      // Hide notification after 3 seconds
      setTimeout(() => {
        setNotification({ show: false, message: "", type: "success" });
      }, 3000);
    } catch (error) {
      console.error("Upload error:", error);
      
      // Show error notification
      setNotification({
        show: true,
        message: "Error uploading files. Please try again.",
        type: "error",
      });

      // Hide notification after 3 seconds
      setTimeout(() => {
        setNotification({ show: false, message: "", type: "error" });
      }, 3000);
    } finally {
      // Reset the file input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      
      setIsUploading(false);
    }
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const closeNotification = () => {
    setNotification({ show: false, message: "", type: "success" });
  };

  return (
    <div className="relative">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleUpload}
        className="hidden"
        multiple
        accept="image/*,video/*,audio/*,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/plain,application/zip,application/x-rar-compressed"
      />
      <button
        className="flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        onClick={triggerFileInput}
        disabled={isUploading}
      >
        <Upload className="h-4 w-4" />
        {isUploading ? "Uploading..." : "Upload Files"}
      </button>

      {/* Notification */}
      {notification.show && (
        <div
          className={`fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-md p-4 shadow-lg ${
            notification.type === "success" ? "bg-green-500" : "bg-red-500"
          } text-white`}
        >
          {notification.type === "success" ? (
            <Check className="h-5 w-5" />
          ) : (
            <X className="h-5 w-5" />
          )}
          <span>{notification.message}</span>
          <button
            className="ml-2 rounded-full p-1 hover:bg-white/20"
            onClick={closeNotification}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
} 