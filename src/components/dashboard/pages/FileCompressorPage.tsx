"use client";

import { useState } from "react";
import { useFiles } from "@/lib/context/FileContext";
import { 
  FileArchive,
  Upload,
  Download,
  Check,
  RefreshCw,
  Settings,
  Zap
} from "lucide-react";

export function FileCompressorPage() {
  const { files } = useFiles();
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isCompressing, setIsCompressing] = useState(false);
  const [compressionComplete, setCompressionComplete] = useState(false);
  const [compressionLevel, setCompressionLevel] = useState<"low" | "medium" | "high">("medium");
  const [compressionFormat, setCompressionFormat] = useState<"zip" | "rar" | "7z">("zip");

  // Handle file selection
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const fileArray = Array.from(e.target.files);
      setUploadedFiles(fileArray);
    }
  };

  // Start compression process
  const handleStartCompression = () => {
    if (uploadedFiles.length === 0) return;
    
    setIsCompressing(true);
    
    // Simulate compression process
    setTimeout(() => {
      setIsCompressing(false);
      setCompressionComplete(true);
    }, 3000);
  };

  // Reset compression
  const handleReset = () => {
    setUploadedFiles([]);
    setCompressionComplete(false);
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

  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Calculate total original size
  const totalOriginalSize = uploadedFiles.reduce((acc, file) => acc + file.size, 0);
  const estimatedCompressedSize = calculateEstimatedSize();
  const savingsPercentage = totalOriginalSize > 0 
    ? Math.round(((totalOriginalSize - estimatedCompressedSize) / totalOriginalSize) * 100) 
    : 0;

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Compress Files</h1>
          <p className="text-muted-foreground">Make your files smaller to save space</p>
        </div>
      </div>

      {/* Step 1: Upload files */}
      {!uploadedFiles.length && !compressionComplete && (
        <div className="space-y-4">
          <div className="rounded-lg border border-dashed p-8">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-primary/10 p-3">
                <FileArchive className="h-8 w-8 text-yellow-500" />
              </div>
              <h3 className="mb-2 text-lg font-medium">Compress Your Files</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Drag and drop files here or click to browse
              </p>
              <p className="mb-6 text-xs text-muted-foreground">
                Supported formats: PDF, JPG, PNG, DOC, XLS, and more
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
        </div>
      )}

      {/* Step 2: Compression options */}
      {uploadedFiles.length > 0 && !isCompressing && !compressionComplete && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Compression Options</h2>
            <button 
              className="text-sm text-primary hover:underline"
              onClick={() => setUploadedFiles([])}
            >
              Change files
            </button>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border bg-card p-6">
              <h3 className="mb-4 text-lg font-medium">Files to Compress</h3>
              <ul className="mb-6 space-y-2 max-h-[300px] overflow-y-auto">
                {uploadedFiles.map((file, index) => (
                  <li key={index} className="flex items-center justify-between rounded-md border bg-background p-3">
                    <div className="flex items-center space-x-3">
                      <FileArchive className="h-5 w-5 text-yellow-500" />
                      <div>
                        <p className="font-medium line-clamp-1">{file.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatFileSize(file.size)}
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
              
              <div className="flex items-center justify-between text-sm">
                <span>Total size:</span>
                <span className="font-medium">{formatFileSize(totalOriginalSize)}</span>
              </div>
            </div>
            
            <div className="rounded-lg border bg-card p-6">
              <h3 className="mb-4 text-lg font-medium flex items-center">
                <Settings className="mr-2 h-5 w-5" />
                Compression Settings
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Compression Format</label>
                  <select 
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                    value={compressionFormat}
                    onChange={(e) => setCompressionFormat(e.target.value as "zip" | "rar" | "7z")}
                  >
                    <option value="zip">ZIP (Most compatible)</option>
                    <option value="rar">RAR (Better compression)</option>
                    <option value="7z">7Z (Best compression)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Compression Level</label>
                  <select 
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                    value={compressionLevel}
                    onChange={(e) => setCompressionLevel(e.target.value as "low" | "medium" | "high")}
                  >
                    <option value="low">Low (Faster, larger file size)</option>
                    <option value="medium">Medium (Balanced)</option>
                    <option value="high">High (Slower, smaller file size)</option>
                  </select>
                </div>
                
                <div className="pt-4">
                  <h4 className="text-sm font-medium mb-2">Compression Summary</h4>
                  <div className="rounded-md bg-background p-4 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Original size:</span>
                      <span>{formatFileSize(totalOriginalSize)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Estimated compressed size:</span>
                      <span className="text-green-600 dark:text-green-400 font-medium">
                        {formatFileSize(estimatedCompressedSize)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Estimated savings:</span>
                      <span className="text-green-600 dark:text-green-400 font-medium">
                        {savingsPercentage}%
                      </span>
                    </div>
                    
                    <div className="mt-2 pt-2 border-t">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                        <div 
                          className="h-full bg-green-500" 
                          style={{ width: `${savingsPercentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <button
            className="inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            onClick={handleStartCompression}
          >
            <Zap className="mr-2 h-4 w-4" />
            Start Compression
          </button>
        </div>
      )}

      {/* Step 3: Compressing */}
      {isCompressing && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Compressing Files</h2>
          <div className="rounded-lg border bg-card p-8">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-primary/10 p-3">
                <RefreshCw className="h-8 w-8 animate-spin text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-medium">Compressing your files...</h3>
              <p className="text-sm text-muted-foreground">
                This may take a few moments depending on file size and compression level
              </p>
              
              <div className="mt-6 w-full max-w-md">
                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <div className="h-full animate-progress bg-primary" style={{ width: '75%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step 4: Compression complete */}
      {compressionComplete && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Compression Complete</h2>
          <div className="rounded-lg border bg-card p-8">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-green-100 p-3 dark:bg-green-900">
                <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="mb-2 text-lg font-medium">Your files have been compressed successfully!</h3>
              <p className="mb-2 text-sm text-muted-foreground">
                {uploadedFiles.length} file{uploadedFiles.length !== 1 ? 's' : ''} compressed to {compressionFormat.toUpperCase()}
              </p>
              <p className="mb-6 text-sm font-medium text-green-600 dark:text-green-400">
                Saved {savingsPercentage}% of original size
              </p>
              
              <div className="mb-6 w-full max-w-md">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span>Original: {formatFileSize(totalOriginalSize)}</span>
                  <span>Compressed: {formatFileSize(estimatedCompressedSize)}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                  <div 
                    className="h-full bg-green-500" 
                    style={{ width: `${savingsPercentage}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                  onClick={() => alert("In a real app, this would download the compressed file")}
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
        </div>
      )}
    </div>
  );
} 