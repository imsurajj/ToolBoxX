"use client";

import { useState } from "react";
import { FileText, MoreVertical, Download, Trash2, Eye, X } from "lucide-react";
import { useFiles } from "@/lib/context/FileContext";
import FilePreview from "@/components/dashboard/FilePreview";
import { toast } from "sonner";

export default function DocumentsPage() {
  const { files, deleteFile } = useFiles();
  const documentFiles = files.filter(file => file.type === "document");
  const [selectedFile, setSelectedFile] = useState<typeof files[0] | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  const toggleDropdown = (id: string) => {
    if (activeDropdown === id) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(id);
    }
  };

  const handlePreview = (file: typeof files[0]) => {
    setSelectedFile(file);
    setShowPreview(true);
    setActiveDropdown(null);
  };

  const handleDelete = (id: string) => {
    deleteFile(id);
    toast.success("File deleted successfully");
    setActiveDropdown(null);
  };

  const handleDownload = (file: typeof files[0]) => {
    // Create a download link for the file
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success("File download started");
    setActiveDropdown(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Documents</h1>
          <p className="text-muted-foreground">
            Manage and organize your document files.
          </p>
        </div>
      </div>
      
      <div className="mt-8">
        {documentFiles.length > 0 ? (
          <div className="bg-card rounded-lg border shadow-sm">
            <div className="p-4 border-b">
              <h2 className="text-xl font-semibold">Your Documents</h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Name</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden md:table-cell">Size</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground hidden md:table-cell">Modified</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {documentFiles.map((file) => (
                    <tr key={file.id} className="border-b hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-3">
                          <FileText className="h-5 w-5 text-green-500" />
                          <span className="font-medium truncate max-w-[200px]">{file.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground hidden md:table-cell">
                        {formatFileSize(file.size)}
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground hidden md:table-cell">
                        {formatDate(file.lastModified)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="relative inline-block">
                          <button
                            onClick={() => toggleDropdown(file.id)}
                            className="p-1 rounded-md hover:bg-muted"
                          >
                            <MoreVertical className="h-4 w-4" />
                          </button>
                          
                          {activeDropdown === file.id && (
                            <div className="absolute right-0 mt-1 w-48 bg-card rounded-md shadow-lg border z-10">
                              <div className="py-1">
                                <button
                                  onClick={() => handlePreview(file)}
                                  className="flex items-center w-full px-4 py-2 text-sm text-left hover:bg-muted"
                                >
                                  <Eye className="h-4 w-4 mr-2" />
                                  Preview
                                </button>
                                <button
                                  onClick={() => handleDownload(file)}
                                  className="flex items-center w-full px-4 py-2 text-sm text-left hover:bg-muted"
                                >
                                  <Download className="h-4 w-4 mr-2" />
                                  Download
                                </button>
                                <button
                                  onClick={() => handleDelete(file.id)}
                                  className="flex items-center w-full px-4 py-2 text-sm text-left text-destructive hover:bg-muted"
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Delete
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-card rounded-lg border shadow-sm p-8 text-center">
            <FileText className="h-12 w-12 mx-auto text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold">No Documents Found</h2>
            <p className="mt-2 text-muted-foreground">
              Upload some document files to get started.
            </p>
          </div>
        )}
      </div>

      {/* File Preview Modal */}
      {showPreview && selectedFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="relative bg-card rounded-lg shadow-lg max-w-3xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold">{selectedFile.name}</h3>
              <button
                onClick={() => setShowPreview(false)}
                className="p-1 rounded-full hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-4 overflow-auto max-h-[calc(90vh-8rem)]">
              <FilePreview file={selectedFile} />
            </div>
            
            <div className="p-4 border-t flex justify-end space-x-2">
              <button
                onClick={() => setShowPreview(false)}
                className="px-4 py-2 rounded-md border hover:bg-muted transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 