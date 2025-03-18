"use client";

import { useState } from "react";
import { useFiles } from "@/lib/context/FileContext";
import { 
  FileText, 
  FileImage, 
  FileVideo, 
  FileAudio, 
  FileArchive,
  Upload,
  Download,
  Check,
  RefreshCw,
  Layers,
  Trash2,
  ArrowRight,
  Plus
} from "lucide-react";

type BatchAction = 
  | "rename" 
  | "convert" 
  | "resize" 
  | "compress" 
  | "watermark";

interface BatchActionOption {
  id: BatchAction;
  title: string;
  description: string;
  icon: React.ReactNode;
  supportedFormats: string[];
}

export function BatchProcessingPage() {
  const { files } = useFiles();
  const [selectedAction, setSelectedAction] = useState<BatchAction | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingComplete, setProcessingComplete] = useState(false);
  const [prefix, setPrefix] = useState("");
  const [suffix, setSuffix] = useState("");
  const [replaceText, setReplaceText] = useState({ from: "", to: "" });
  const [watermarkText, setWatermarkText] = useState("");
  const [watermarkPosition, setWatermarkPosition] = useState("bottom-right");
  const [resizeOptions, setResizeOptions] = useState({ width: 800, height: 600, maintainAspectRatio: true });

  // Batch action options
  const batchActions: BatchActionOption[] = [
    {
      id: "rename",
      title: "Batch Rename",
      description: "Rename multiple files at once with patterns",
      icon: <FileText className="h-8 w-8 text-blue-500" />,
      supportedFormats: ["All file types"],
    },
    {
      id: "convert",
      title: "Batch Convert",
      description: "Convert multiple files to different formats",
      icon: <FileArchive className="h-8 w-8 text-purple-500" />,
      supportedFormats: ["Images", "Documents", "Audio", "Video"],
    },
    {
      id: "resize",
      title: "Batch Resize",
      description: "Resize multiple images at once",
      icon: <FileImage className="h-8 w-8 text-green-500" />,
      supportedFormats: ["JPG", "PNG", "GIF", "WebP"],
    },
    {
      id: "compress",
      title: "Batch Compress",
      description: "Compress multiple files to reduce size",
      icon: <FileArchive className="h-8 w-8 text-yellow-500" />,
      supportedFormats: ["PDF", "Images", "ZIP", "RAR"],
    },
    {
      id: "watermark",
      title: "Batch Watermark",
      description: "Add watermarks to multiple images",
      icon: <FileImage className="h-8 w-8 text-red-500" />,
      supportedFormats: ["JPG", "PNG"],
    },
  ];

  // Handle file selection
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const fileArray = Array.from(e.target.files);
      setUploadedFiles(fileArray);
    }
  };

  // Handle action selection
  const handleActionSelect = (actionId: BatchAction) => {
    setSelectedAction(actionId);
    setProcessingComplete(false);
  };

  // Start batch processing
  const handleStartProcessing = () => {
    if (!selectedAction || uploadedFiles.length === 0) return;
    
    setIsProcessing(true);
    
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      setProcessingComplete(true);
    }, 3000);
  };

  // Reset batch processing
  const handleReset = () => {
    setSelectedAction(null);
    setUploadedFiles([]);
    setProcessingComplete(false);
    setPrefix("");
    setSuffix("");
    setReplaceText({ from: "", to: "" });
    setWatermarkText("");
    setWatermarkPosition("bottom-right");
    setResizeOptions({ width: 800, height: 600, maintainAspectRatio: true });
  };

  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Get selected action
  const selectedActionOption = selectedAction 
    ? batchActions.find(action => action.id === selectedAction) 
    : null;

  // Preview renamed filename
  const previewRenamedFilename = (originalName: string) => {
    let newName = originalName;
    
    // Get file extension
    const lastDotIndex = originalName.lastIndexOf('.');
    const extension = lastDotIndex !== -1 ? originalName.substring(lastDotIndex) : '';
    const nameWithoutExtension = lastDotIndex !== -1 ? originalName.substring(0, lastDotIndex) : originalName;
    
    // Apply prefix
    if (prefix) {
      newName = prefix + nameWithoutExtension;
    } else {
      newName = nameWithoutExtension;
    }
    
    // Apply text replacement
    if (replaceText.from && replaceText.to) {
      newName = newName.replace(new RegExp(replaceText.from, 'g'), replaceText.to);
    }
    
    // Apply suffix
    if (suffix) {
      newName = newName + suffix;
    }
    
    // Add extension back
    newName = newName + extension;
    
    return newName;
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Bulk Actions</h1>
          <p className="text-muted-foreground">Edit multiple files at once</p>
        </div>
      </div>

      {/* Step 1: Select batch action */}
      {!selectedAction && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Select Batch Action</h2>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {batchActions.map((action) => (
              <button
                key={action.id}
                className="flex flex-col items-center rounded-lg border bg-card p-6 text-center transition-all hover:border-primary hover:shadow-md"
                onClick={() => handleActionSelect(action.id)}
              >
                <div className="mb-4 rounded-full bg-primary/10 p-3">
                  {action.icon}
                </div>
                <h3 className="mb-2 text-lg font-medium">{action.title}</h3>
                <p className="mb-4 text-sm text-muted-foreground">{action.description}</p>
                <div className="mt-auto text-xs text-muted-foreground">
                  <p>Supported: {action.supportedFormats.join(", ")}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Upload files */}
      {selectedAction && !uploadedFiles.length && !processingComplete && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Upload Files</h2>
            <button 
              className="text-sm text-primary hover:underline"
              onClick={handleReset}
            >
              Change action
            </button>
          </div>
          
          <div className="rounded-lg border border-dashed p-8">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-primary/10 p-3">
                {selectedActionOption?.icon}
              </div>
              <h3 className="mb-2 text-lg font-medium">{selectedActionOption?.title}</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Drag and drop files here or click to browse
              </p>
              <p className="mb-6 text-xs text-muted-foreground">
                Supported formats: {selectedActionOption?.supportedFormats.join(", ")}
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

      {/* Step 3: Configure batch action */}
      {selectedAction && uploadedFiles.length > 0 && !isProcessing && !processingComplete && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Configure {selectedActionOption?.title}</h2>
            <button 
              className="text-sm text-primary hover:underline"
              onClick={() => setUploadedFiles([])}
            >
              Change files
            </button>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border bg-card p-6">
              <h3 className="mb-4 text-lg font-medium">Files to Process</h3>
              <ul className="mb-6 space-y-2 max-h-[300px] overflow-y-auto">
                {uploadedFiles.map((file, index) => (
                  <li key={index} className="flex items-center justify-between rounded-md border bg-background p-3">
                    <div className="flex items-center space-x-3">
                      {selectedAction === "rename" ? (
                        <FileText className="h-5 w-5 text-blue-500" />
                      ) : selectedAction === "resize" || selectedAction === "watermark" ? (
                        <FileImage className="h-5 w-5 text-green-500" />
                      ) : selectedAction === "compress" ? (
                        <FileArchive className="h-5 w-5 text-yellow-500" />
                      ) : (
                        <FileText className="h-5 w-5 text-gray-500" />
                      )}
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
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
              
              <div className="flex items-center justify-between text-sm">
                <span>Total files:</span>
                <span className="font-medium">{uploadedFiles.length}</span>
              </div>
            </div>
            
            <div className="rounded-lg border bg-card p-6">
              <h3 className="mb-4 text-lg font-medium flex items-center">
                <Layers className="mr-2 h-5 w-5" />
                {selectedActionOption?.title} Settings
              </h3>
              
              <div className="space-y-4">
                {/* Batch Rename Settings */}
                {selectedAction === "rename" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Add Prefix</label>
                      <input 
                        type="text" 
                        className="w-full rounded-md border border-input bg-background px-3 py-2"
                        placeholder="e.g., IMG_"
                        value={prefix}
                        onChange={(e) => setPrefix(e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1">Add Suffix</label>
                      <input 
                        type="text" 
                        className="w-full rounded-md border border-input bg-background px-3 py-2"
                        placeholder="e.g., _edited"
                        value={suffix}
                        onChange={(e) => setSuffix(e.target.value)}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label className="block text-sm font-medium mb-1">Replace Text</label>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          className="w-full rounded-md border border-input bg-background px-3 py-2"
                          placeholder="Find"
                          value={replaceText.from}
                          onChange={(e) => setReplaceText({ ...replaceText, from: e.target.value })}
                        />
                        <ArrowRight className="h-5 w-5 self-center" />
                        <input 
                          type="text" 
                          className="w-full rounded-md border border-input bg-background px-3 py-2"
                          placeholder="Replace"
                          value={replaceText.to}
                          onChange={(e) => setReplaceText({ ...replaceText, to: e.target.value })}
                        />
                      </div>
                    </div>
                    
                    {/* Preview */}
                    {(prefix || suffix || (replaceText.from && replaceText.to)) && uploadedFiles.length > 0 && (
                      <div className="mt-4 p-3 bg-background rounded-md">
                        <h4 className="text-sm font-medium mb-2">Preview:</h4>
                        <div className="space-y-1">
                          <div className="flex items-center text-xs">
                            <span className="text-muted-foreground">Original:</span>
                            <span className="ml-2 font-mono">{uploadedFiles[0].name}</span>
                          </div>
                          <div className="flex items-center text-xs">
                            <span className="text-muted-foreground">New:</span>
                            <span className="ml-2 font-mono text-green-600 dark:text-green-400">
                              {previewRenamedFilename(uploadedFiles[0].name)}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
                
                {/* Batch Resize Settings */}
                {selectedAction === "resize" && (
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <label className="block text-sm font-medium mb-1">Width (px)</label>
                        <input 
                          type="number" 
                          className="w-full rounded-md border border-input bg-background px-3 py-2"
                          value={resizeOptions.width}
                          onChange={(e) => setResizeOptions({ 
                            ...resizeOptions, 
                            width: parseInt(e.target.value) || 0 
                          })}
                        />
                      </div>
                      <div className="flex-1">
                        <label className="block text-sm font-medium mb-1">Height (px)</label>
                        <input 
                          type="number" 
                          className="w-full rounded-md border border-input bg-background px-3 py-2"
                          value={resizeOptions.height}
                          onChange={(e) => setResizeOptions({ 
                            ...resizeOptions, 
                            height: parseInt(e.target.value) || 0 
                          })}
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <input 
                        type="checkbox" 
                        id="maintainAspectRatio" 
                        className="rounded border-input h-4 w-4"
                        checked={resizeOptions.maintainAspectRatio}
                        onChange={(e) => setResizeOptions({ 
                          ...resizeOptions, 
                          maintainAspectRatio: e.target.checked 
                        })}
                      />
                      <label htmlFor="maintainAspectRatio" className="ml-2 text-sm">
                        Maintain aspect ratio
                      </label>
                    </div>
                  </div>
                )}
                
                {/* Batch Watermark Settings */}
                {selectedAction === "watermark" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Watermark Text</label>
                      <input 
                        type="text" 
                        className="w-full rounded-md border border-input bg-background px-3 py-2"
                        placeholder="e.g., © Your Name"
                        value={watermarkText}
                        onChange={(e) => setWatermarkText(e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1">Position</label>
                      <select 
                        className="w-full rounded-md border border-input bg-background px-3 py-2"
                        value={watermarkPosition}
                        onChange={(e) => setWatermarkPosition(e.target.value)}
                      >
                        <option value="top-left">Top Left</option>
                        <option value="top-right">Top Right</option>
                        <option value="center">Center</option>
                        <option value="bottom-left">Bottom Left</option>
                        <option value="bottom-right">Bottom Right</option>
                      </select>
                    </div>
                  </div>
                )}
                
                {/* Batch Convert Settings */}
                {selectedAction === "convert" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Target Format</label>
                      <select className="w-full rounded-md border border-input bg-background px-3 py-2">
                        <option value="jpg">JPG</option>
                        <option value="png">PNG</option>
                        <option value="pdf">PDF</option>
                        <option value="mp3">MP3</option>
                        <option value="mp4">MP4</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-1">Quality</label>
                      <select className="w-full rounded-md border border-input bg-background px-3 py-2">
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                      </select>
                    </div>
                  </div>
                )}
                
                {/* Batch Compress Settings */}
                {selectedAction === "compress" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Compression Level</label>
                      <select className="w-full rounded-md border border-input bg-background px-3 py-2">
                        <option value="high">High (smaller file size)</option>
                        <option value="medium">Medium (balanced)</option>
                        <option value="low">Low (better quality)</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <button
            className="inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            onClick={handleStartProcessing}
          >
            <Layers className="mr-2 h-4 w-4" />
            Start Processing
          </button>
        </div>
      )}

      {/* Step 4: Processing */}
      {isProcessing && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Processing Files</h2>
          <div className="rounded-lg border bg-card p-8">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-primary/10 p-3">
                <RefreshCw className="h-8 w-8 animate-spin text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-medium">Processing your files...</h3>
              <p className="text-sm text-muted-foreground">
                This may take a few moments depending on file size and complexity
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

      {/* Step 5: Processing complete */}
      {processingComplete && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Processing Complete</h2>
          <div className="rounded-lg border bg-card p-8">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-green-100 p-3 dark:bg-green-900">
                <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="mb-2 text-lg font-medium">Your files have been processed successfully!</h3>
              <p className="mb-6 text-sm text-muted-foreground">
                {uploadedFiles.length} file{uploadedFiles.length !== 1 ? 's' : ''} processed with {selectedActionOption?.title}
              </p>
              
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                  onClick={() => alert("In a real app, this would download the processed files")}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download All
                </button>
                <button
                  className="inline-flex items-center justify-center rounded-md bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary/80"
                  onClick={handleReset}
                >
                  Process More Files
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 