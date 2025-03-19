"use client";

import { useState } from "react";
import { useFiles } from "@/lib/context/FileContext";
import { FileCard } from "./FileCard";
import { UploadButton } from "./UploadButton";
import { StatsCard } from "./StatsCard";
import { 
  HardDrive, 
  FileText, 
  Image as ImageIcon, 
  Music, 
  Video,
  Filter, 
  FileArchive,
  FileCog,
  Download,
  RefreshCw
} from "lucide-react";

type FileType = "all" | "documents" | "images" | "videos" | "audio" | "archives";
type ConversionType = "none" | "pdf-to-image" | "image-to-pdf" | "compress" | "audio-to-mp3" | "video-to-mp4";

export function Dashboard() {
  const { files } = useFiles();
  const [activeFilter, setActiveFilter] = useState<FileType>("all");
  const [activeConversion, setActiveConversion] = useState<ConversionType>("none");
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [isConverting, setIsConverting] = useState(false);

  // Calculate stats
  const totalFiles = files.length;
  const totalSize = files.reduce((acc, file) => acc + file.size, 0);
  const documentCount = files.filter(file => 
    file.type.includes('pdf') || 
    file.type.includes('doc') || 
    file.type.includes('txt') || 
    file.type.includes('xls')
  ).length;
  const imageCount = files.filter(file => file.type.includes('image')).length;
  const videoCount = files.filter(file => file.type.includes('video')).length;
  const audioCount = files.filter(file => file.type.includes('audio')).length;
  const archiveCount = files.filter(file => 
    file.type.includes('zip') || 
    file.type.includes('rar') || 
    file.type.includes('tar') || 
    file.type.includes('gz')
  ).length;

  // Format bytes to human-readable format
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Filter files based on active filter
  const filteredFiles = files.filter(file => {
    switch (activeFilter) {
      case "documents":
        return file.type.includes('pdf') || 
               file.type.includes('doc') || 
               file.type.includes('txt') || 
               file.type.includes('xls');
      case "images":
        return file.type.includes('image');
      case "videos":
        return file.type.includes('video');
      case "audio":
        return file.type.includes('audio');
      case "archives":
        return file.type.includes('zip') || 
               file.type.includes('rar') || 
               file.type.includes('tar') || 
               file.type.includes('gz');
      default:
        return true;
    }
  });

  // Sort files by upload date (newest first)
  const sortedFiles = [...filteredFiles].map(file => ({
    ...file,
    uploadDate: typeof file.uploadDate === 'string' 
      ? file.uploadDate 
      : file.uploadDate instanceof Date 
        ? file.uploadDate.toISOString()
        : new Date(file.uploadDate).toISOString()
  })).sort((a, b) => 
    new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
  );

  // Handle file selection for conversion
  const toggleFileSelection = (fileId: string) => {
    setSelectedFiles(prev => 
      prev.includes(fileId) 
        ? prev.filter(id => id !== fileId) 
        : [...prev, fileId]
    );
  };

  // Handle file conversion
  const handleConversion = () => {
    if (selectedFiles.length === 0 || activeConversion === "none") return;
    
    setIsConverting(true);
    
    // Simulate conversion process
    setTimeout(() => {
      // In a real app, this would be an actual conversion process
      setIsConverting(false);
      setSelectedFiles([]);
      setActiveConversion("none");
      
      // Show success message (in a real app)
      alert("Conversion completed successfully!");
    }, 2000);
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <UploadButton />
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
        <StatsCard 
          title="Total Storage" 
          value={formatBytes(totalSize)} 
          icon={<HardDrive className="h-5 w-5" />} 
          description={`${totalFiles} files`} 
        />
        <StatsCard 
          title="Documents" 
          value={documentCount.toString()} 
          icon={<FileText className="h-5 w-5" />} 
          description="PDF, DOC, TXT, XLS" 
        />
        <StatsCard 
          title="Images" 
          value={imageCount.toString()} 
          icon={<ImageIcon className="h-5 w-5" />} 
          description="JPG, PNG, GIF, SVG" 
        />
        <StatsCard 
          title="Media" 
          value={(videoCount + audioCount).toString()} 
          icon={<Video className="h-5 w-5" />} 
          description={`${videoCount} videos, ${audioCount} audio`} 
        />
        <StatsCard 
          title="Archives" 
          value={archiveCount.toString()} 
          icon={<FileArchive className="h-5 w-5" />} 
          description="ZIP, RAR, TAR" 
        />
      </div>

      {/* File filters */}
      <div className="flex flex-wrap gap-2">
        <button 
          className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium ${
            activeFilter === "all" 
              ? "bg-primary text-primary-foreground" 
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
          onClick={() => setActiveFilter("all")}
        >
          <Filter className="h-4 w-4 mr-1" />
          All Files
        </button>
        <button 
          className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium ${
            activeFilter === "documents" 
              ? "bg-primary text-primary-foreground" 
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
          onClick={() => setActiveFilter("documents")}
        >
          <FileText className="h-4 w-4 mr-1" />
          Documents
        </button>
        <button 
          className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium ${
            activeFilter === "images" 
              ? "bg-primary text-primary-foreground" 
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
          onClick={() => setActiveFilter("images")}
        >
          <ImageIcon className="h-4 w-4 mr-1" />
          Images
        </button>
        <button 
          className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium ${
            activeFilter === "videos" 
              ? "bg-primary text-primary-foreground" 
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
          onClick={() => setActiveFilter("videos")}
        >
          <Video className="h-4 w-4 mr-1" />
          Videos
        </button>
        <button 
          className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium ${
            activeFilter === "audio" 
              ? "bg-primary text-primary-foreground" 
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
          onClick={() => setActiveFilter("audio")}
        >
          <Music className="h-4 w-4 mr-1" />
          Audio
        </button>
        <button 
          className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium ${
            activeFilter === "archives" 
              ? "bg-primary text-primary-foreground" 
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
          onClick={() => setActiveFilter("archives")}
        >
          <FileArchive className="h-4 w-4 mr-1" />
          Archives
        </button>
      </div>

      {/* Conversion tools (visible when files are selected) */}
      {selectedFiles.length > 0 && (
        <div className="bg-card border rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">{selectedFiles.length} file(s) selected</h3>
            <button 
              className="text-sm text-muted-foreground hover:text-foreground"
              onClick={() => setSelectedFiles([])}
            >
              Clear selection
            </button>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <select 
              className="rounded-md border border-input bg-background px-3 py-1.5 text-sm"
              value={activeConversion}
              onChange={(e) => setActiveConversion(e.target.value as ConversionType)}
            >
              <option value="none">Select conversion...</option>
              <option value="pdf-to-image">PDF to Image</option>
              <option value="image-to-pdf">Images to PDF</option>
              <option value="compress">Compress Files</option>
              <option value="audio-to-mp3">Convert Audio to MP3</option>
              <option value="video-to-mp4">Convert Video to MP4</option>
            </select>
            
            <button 
              className="flex items-center gap-1 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              onClick={handleConversion}
              disabled={activeConversion === "none" || isConverting}
            >
              {isConverting ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-1 animate-spin" />
                  Converting...
                </>
              ) : (
                <>
                  <FileCog className="h-4 w-4 mr-1" />
                  Convert
                </>
              )}
            </button>
            
            <button 
              className="flex items-center gap-1 rounded-md bg-secondary px-3 py-1.5 text-sm font-medium text-secondary-foreground hover:bg-secondary/80"
              onClick={() => alert("Download functionality would be implemented here")}
            >
              <Download className="h-4 w-4 mr-1" />
              Download All
            </button>
          </div>
        </div>
      )}

      <div>
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-xl font-semibold">
            {activeFilter === "all" ? "All Files" : 
             activeFilter === "documents" ? "Documents" :
             activeFilter === "images" ? "Images" :
             activeFilter === "videos" ? "Videos" :
             activeFilter === "audio" ? "Audio" : "Archives"}
          </h2>
          {sortedFiles.length > 0 && (
            <span className="text-sm text-muted-foreground">
              {sortedFiles.length} file{sortedFiles.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>
        
        {sortedFiles.length > 0 ? (
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {sortedFiles.map((file) => (
              <FileCard 
                key={file.id} 
                file={file} 
                isSelected={selectedFiles.includes(file.id)}
                onSelect={() => toggleFileSelection(file.id)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed p-6 text-center">
            <h3 className="mb-2 text-lg font-medium">No files found</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              {activeFilter === "all" 
                ? "Upload your first file to get started" 
                : `No ${activeFilter} files found. Upload some or change the filter.`}
            </p>
            <UploadButton />
          </div>
        )}
      </div>
    </div>
  );
} 