"use client";

import { useState } from "react";
import { FileArchive, Upload, Download, Check, RefreshCw } from "lucide-react";
import { Settings, Zap } from "lucide-react";
import { compressFiles, downloadBlob } from "@/lib/utils/fileConverter";
import { toast } from "sonner";

export function FileCompressorPage() {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isCompressing, setIsCompressing] = useState(false);
  const [compressionComplete, setCompressionComplete] = useState(false);
  const [compressionLevel, setCompressionLevel] = useState<"low" | "medium" | "high">("medium");
  const [compressionFormat, setCompressionFormat] = useState<"zip" | "rar" | "7z">("zip");
  const [compressedFile, setCompressedFile] = useState<Blob | null>(null);

  // Handle file selection
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const fileArray = Array.from(e.target.files);
      setUploadedFiles(fileArray);
    }
  };

  // Start compression process
  const handleStartCompression = async () => {
    if (uploadedFiles.length === 0) return;
    
    setIsCompressing(true);
    
    try {
      const compressed = await compressFiles(uploadedFiles, compressionLevel);
      setCompressedFile(compressed);
      setIsCompressing(false);
      setCompressionComplete(true);
      toast.success('Files compressed successfully!');
    } catch (error) {
      console.error('Compression error:', error);
      toast.error('Error during compression. Please try again.');
      setIsCompressing(false);
    }
  };

  // Handle download
  const handleDownload = () => {
    if (!compressedFile) return;
    
    downloadBlob(compressedFile, `compressed.${compressionFormat}`);
  };

  // Reset compression
  const handleReset = () => {
    setUploadedFiles([]);
    setCompressionComplete(false);
    setCompressedFile(null);
  };

  // Calculate estimated compressed size
  const calculateEstimatedSize = () => {
    const totalSize = uploadedFiles.reduce((acc, file) => acc + file.size, 0);
    
    // Apply compression ratio based on level
    const compressionRatio = 
      compressionLevel === "low" ? 0.8 :
      compressionLevel === "medium" ? 0.6 :
      0.4; // high compression
    
    return totalSize * compressionRatio;
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Compress Files</h1>
          <p className="text-muted-foreground">Reduce file size while maintaining quality</p>
        </div>
      </div>

      {!uploadedFiles.length && !compressionComplete && (
        <div className="rounded-lg border border-dashed p-8">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="mb-4 rounded-full bg-primary/10 p-3">
              <FileArchive className="h-8 w-8 text-primary" />
            </div>
            <h3 className="mb-2 text-lg font-medium">Upload Files to Compress</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              Drag and drop files here or click to browse
            </p>
            <label className="inline-flex cursor-pointer items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
              <Upload className="mr-2 h-4 w-4" />
              Browse Files
              <input 
                type="file" 
                className="hidden" 
                multiple 
                onChange={handleFileSelect} 
              />
            </label>
          </div>
        </div>
      )}

      {uploadedFiles.length > 0 && !isCompressing && !compressionComplete && (
        <div className="space-y-4">
          <div className="rounded-lg border bg-card p-6">
            <h3 className="mb-4 text-lg font-medium">Files to Compress</h3>
            <ul className="mb-6 space-y-2">
              {uploadedFiles.map((file, index) => (
                <li key={index} className="flex items-center justify-between rounded-md border bg-background p-3">
                  <div className="flex items-center space-x-3">
                    <FileArchive className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">{file.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {(file.size / 1024).toFixed(2)} KB
                      </p>
                    </div>
                  </div>
                  <button 
                    className="text-red-500 hover:text-red-700"
                    onClick={() => {
                      const newFiles = [...uploadedFiles];
                      newFiles.splice(index, 1);
                      setUploadedFiles(newFiles);
                    }}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <div className="mb-6 space-y-4">
              <h3 className="text-lg font-medium">Compression Settings</h3>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium">Compression Level</label>
                <select 
                  className="w-full rounded-md border border-input bg-background px-3 py-2"
                  value={compressionLevel}
                  onChange={(e) => setCompressionLevel(e.target.value as "low" | "medium" | "high")}
                >
                  <option value="low">Low (better quality)</option>
                  <option value="medium">Medium (balanced)</option>
                  <option value="high">High (smaller file size)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium">Output Format</label>
                <select 
                  className="w-full rounded-md border border-input bg-background px-3 py-2"
                  value={compressionFormat}
                  onChange={(e) => setCompressionFormat(e.target.value as "zip" | "rar" | "7z")}
                >
                  <option value="zip">ZIP</option>
                  <option value="rar">RAR</option>
                  <option value="7z">7Z</option>
                </select>
              </div>

              <div className="rounded-md bg-muted p-4">
                <div className="flex items-center gap-2">
                  <Settings className="h-4 w-4 text-muted-foreground" />
                  <p className="text-sm font-medium">Compression Details</p>
                </div>
                <div className="mt-2 space-y-1">
                  <p className="text-sm text-muted-foreground">
                    Original Size: {(uploadedFiles.reduce((acc, file) => acc + file.size, 0) / 1024).toFixed(2)} KB
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Estimated Size: {(calculateEstimatedSize() / 1024).toFixed(2)} KB
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Estimated Savings: {((1 - (calculateEstimatedSize() / uploadedFiles.reduce((acc, file) => acc + file.size, 0))) * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>

            <button
              className="inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              onClick={handleStartCompression}
            >
              <Zap className="mr-2 h-4 w-4" />
              Start Compression
            </button>
          </div>
        </div>
      )}

      {isCompressing && (
        <div className="rounded-lg border bg-card p-8">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="mb-4 rounded-full bg-primary/10 p-3">
              <RefreshCw className="h-8 w-8 animate-spin text-primary" />
            </div>
            <h3 className="mb-2 text-lg font-medium">Compressing your files...</h3>
            <p className="text-sm text-muted-foreground">
              This may take a few moments depending on file size
            </p>
          </div>
        </div>
      )}

      {compressionComplete && (
        <div className="rounded-lg border bg-card p-8">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="mb-4 rounded-full bg-green-100 p-3 dark:bg-green-900">
              <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="mb-2 text-lg font-medium">Compression Complete!</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              Your files have been compressed successfully
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <button
                className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                onClick={handleDownload}
              >
                <Download className="mr-2 h-4 w-4" />
                Download {compressionFormat.toUpperCase()}
              </button>
              <button
                className="inline-flex items-center justify-center rounded-md bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary/80"
                onClick={handleReset}
              >
                Compress More Files
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 