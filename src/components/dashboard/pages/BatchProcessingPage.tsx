"use client";

import { useState } from "react";
import { 
  FileText, 
  Image as ImageIcon, 
  FileArchive,
  Upload,
  Download,
  Check,
  RefreshCw,
  Trash2
} from "lucide-react";

type BatchAction = "rename" | "convert" | "resize" | "compress" | "watermark";

interface BatchActionOption {
  id: BatchAction;
  title: string;
  description: string;
  icon: React.ReactNode;
  supportedFormats: string[];
}

interface BatchProcessingPageProps {
  defaultAction?: BatchAction;
}

export function BatchProcessingPage({ defaultAction }: BatchProcessingPageProps) {
  const [selectedAction, setSelectedAction] = useState<BatchAction | null>(defaultAction || null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingComplete, setProcessingComplete] = useState(false);
  const [prefix, setPrefix] = useState("");
  const [suffix, setSuffix] = useState("");
  const [replaceText, setReplaceText] = useState({ from: "", to: "" });
  const [watermarkText, setWatermarkText] = useState("");
  const [watermarkPosition, setWatermarkPosition] = useState("bottom-right");
  const [resizeOptions, setResizeOptions] = useState({ 
    width: 800, 
    height: 600, 
    maintainAspectRatio: true 
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFiles(Array.from(e.target.files));
    }
  };

  const handleActionSelect = (actionId: BatchAction) => {
    setSelectedAction(actionId);
    setProcessingComplete(false);
  };

  const handleStartProcessing = () => {
    if (!selectedAction || uploadedFiles.length === 0) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setProcessingComplete(true);
    }, 3000);
  };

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

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const batchActions: BatchActionOption[] = [
    {
      id: "rename",
      title: "Batch Rename",
      description: "Rename multiple files at once with patterns",
      icon: <FileText className="h-8 w-8 text-blue-500" />,
      supportedFormats: ["All file types"]
    },
    {
      id: "convert",
      title: "Batch Convert",
      description: "Convert multiple files to different formats",
      icon: <FileArchive className="h-8 w-8 text-purple-500" />,
      supportedFormats: ["Images", "Documents", "Audio", "Video"]
    },
    {
      id: "resize",
      title: "Batch Resize",
      description: "Resize multiple images at once",
      icon: <ImageIcon className="h-8 w-8 text-green-500" />,
      supportedFormats: ["JPG", "PNG", "GIF", "WebP"]
    },
    {
      id: "compress",
      title: "Batch Compress",
      description: "Compress multiple files to reduce size",
      icon: <FileArchive className="h-8 w-8 text-yellow-500" />,
      supportedFormats: ["PDF", "Images", "ZIP", "RAR"]
    },
    {
      id: "watermark",
      title: "Batch Watermark",
      description: "Add watermarks to multiple images",
      icon: <ImageIcon className="h-8 w-8 text-red-500" />,
      supportedFormats: ["JPG", "PNG"]
    }
  ];

  const selectedActionOption = selectedAction 
    ? batchActions.find(action => action.id === selectedAction) 
    : null;

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Batch Processing</h1>
          <p className="text-muted-foreground">Process multiple files at once</p>
        </div>
      </div>

      {!selectedAction && (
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
      )}

      {selectedAction && !uploadedFiles.length && (
        <div className="rounded-lg border border-dashed p-8">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="mb-4 rounded-full bg-primary/10 p-3">
              {selectedActionOption?.icon}
            </div>
            <h3 className="mb-2 text-lg font-medium">{selectedActionOption?.title}</h3>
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

      {selectedAction && uploadedFiles.length > 0 && !isProcessing && !processingComplete && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Files to Process</h2>
            <button 
              className="text-sm text-primary hover:underline"
              onClick={() => setUploadedFiles([])}
            >
              Change files
            </button>
          </div>
          
          <div className="rounded-lg border bg-card p-6">
            <ul className="space-y-2">
              {uploadedFiles.map((file, index) => (
                <li key={index} className="flex items-center justify-between rounded-md border bg-background p-3">
                  <div className="flex items-center space-x-3">
                    {selectedActionOption?.icon}
                    <div>
                      <p className="font-medium">{file.name}</p>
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
            
            <button
              className="mt-4 w-full inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              onClick={handleStartProcessing}
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Start Processing
            </button>
          </div>
        </div>
      )}

      {isProcessing && (
        <div className="rounded-lg border bg-card p-8">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="mb-4 rounded-full bg-primary/10 p-3">
              <RefreshCw className="h-8 w-8 animate-spin text-primary" />
            </div>
            <h3 className="mb-2 text-lg font-medium">Processing your files...</h3>
            <p className="text-sm text-muted-foreground">
              This may take a few moments
            </p>
          </div>
        </div>
      )}

      {processingComplete && (
        <div className="rounded-lg border bg-card p-8">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="mb-4 rounded-full bg-green-100 p-3 dark:bg-green-900">
              <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="mb-2 text-lg font-medium">Processing Complete!</h3>
            <div className="flex gap-2 mt-4">
              <button
                className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                onClick={() => {}}
              >
                <Download className="mr-2 h-4 w-4" />
                Download Results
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
      )}
    </div>
  );
} 