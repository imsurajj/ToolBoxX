"use client";

import { useState } from "react";
import { 
  FileText, 
  FileImage, 
  FileVideo, 
  FileAudio, 
  FileArchive,
  FileCog,
  RefreshCw,
  Upload,
  Download,
  Check
} from "lucide-react";
import { toast } from "sonner";
import {
  convertPDFToImages,
  convertImagesToPDF,
  convertAudioToMp3,
  convertVideoToMp4,
  compressFiles,
  mergePDFs,
  extractPDFPages,
  rotateImage,
  resizeImage,
  downloadBlob
} from "@/lib/utils/fileConverter";
import dynamic from 'next/dynamic';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// Dynamically import PDF-lib to avoid SSR issues
const PDFLib = dynamic(() => import('pdf-lib'), {
  ssr: false
});

type ConversionType = 
  | "pdf-to-image" 
  | "image-to-pdf" 
  | "compress-files" 
  | "audio-to-mp3" 
  | "video-to-mp4"
  | "merge-pdfs"
  | "extract-pdf-pages"
  | "rotate-images"
  | "resize-images";

interface ConversionOption {
  id: ConversionType;
  title: string;
  description: string;
  icon: React.ReactNode;
  supportedFormats: string;
  outputFormat: string;
}

interface FileConverterPageProps {
  defaultConversion?: ConversionType;
}

export function FileConverterPage({ defaultConversion }: FileConverterPageProps) {
  const [selectedConversion, setSelectedConversion] = useState<ConversionType | null>(defaultConversion || null);
  const [isConverting, setIsConverting] = useState(false);
  const [conversionComplete, setConversionComplete] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [convertedFiles, setConvertedFiles] = useState<Blob[]>([]);
  const [imageFormat, setImageFormat] = useState<'jpg' | 'png'>('jpg');
  const [imageQuality, setImageQuality] = useState<'high' | 'medium' | 'low'>('high');
  const [pageSize, setPageSize] = useState<'a4' | 'letter' | 'legal'>('a4');
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [compressionLevel, setCompressionLevel] = useState<'high' | 'medium' | 'low'>('medium');
  const [selectedPages, setSelectedPages] = useState<string>('');
  const [rotationDegrees, setRotationDegrees] = useState<number>(90);
  const [maxWidth, setMaxWidth] = useState<number>(1920);
  const [maxHeight, setMaxHeight] = useState<number>(1080);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Conversion options
  const conversionOptions: ConversionOption[] = [
    {
      id: "pdf-to-image",
      title: "PDF to Image",
      description: "Convert PDF documents to JPG or PNG images",
      icon: <FileImage className="h-8 w-8 text-blue-500" />,
      supportedFormats: "PDF",
      outputFormat: "JPG, PNG"
    },
    {
      id: "image-to-pdf",
      title: "Image to PDF",
      description: "Convert images to PDF documents",
      icon: <FileText className="h-8 w-8 text-red-500" />,
      supportedFormats: "JPG, PNG, GIF, BMP",
      outputFormat: "PDF"
    },
    {
      id: "compress-files",
      title: "Compress Files",
      description: "Reduce file size while maintaining quality",
      icon: <FileArchive className="h-8 w-8 text-yellow-500" />,
      supportedFormats: "PDF, JPG, PNG",
      outputFormat: "Same as input (compressed)"
    },
    {
      id: "audio-to-mp3",
      title: "Audio Converter",
      description: "Convert audio files to MP3 format",
      icon: <FileAudio className="h-8 w-8 text-green-500" />,
      supportedFormats: "WAV, OGG, FLAC, M4A",
      outputFormat: "MP3"
    },
    {
      id: "video-to-mp4",
      title: "Video Converter",
      description: "Convert video files to MP4 format",
      icon: <FileVideo className="h-8 w-8 text-purple-500" />,
      supportedFormats: "AVI, MOV, WMV, MKV",
      outputFormat: "MP4"
    },
    {
      id: "merge-pdfs",
      title: "Merge PDFs",
      description: "Combine multiple PDF files into one document",
      icon: <FileText className="h-8 w-8 text-orange-500" />,
      supportedFormats: "PDF",
      outputFormat: "PDF"
    },
    {
      id: "extract-pdf-pages",
      title: "Extract PDF Pages",
      description: "Extract specific pages from PDF documents",
      icon: <FileText className="h-8 w-8 text-indigo-500" />,
      supportedFormats: "PDF",
      outputFormat: "PDF"
    },
    {
      id: "rotate-images",
      title: "Rotate Images",
      description: "Rotate images to the desired orientation",
      icon: <FileImage className="h-8 w-8 text-cyan-500" />,
      supportedFormats: "JPG, PNG, GIF",
      outputFormat: "Same as input"
    },
    {
      id: "resize-images",
      title: "Resize Images",
      description: "Change image dimensions or reduce file size",
      icon: <FileImage className="h-8 w-8 text-teal-500" />,
      supportedFormats: "JPG, PNG, GIF",
      outputFormat: "Same as input (resized)"
    }
  ];

  // Add this helper function after the conversionOptions array
  const getAcceptedFileTypes = (conversionType: ConversionType): string => {
    switch (conversionType) {
      case 'pdf-to-image':
        return '.pdf';
      case 'image-to-pdf':
        return '.jpg,.jpeg,.png,.gif,.bmp';
      case 'compress-files':
        return '.pdf,.jpg,.jpeg,.png';
      case 'audio-to-mp3':
        return '.wav,.ogg,.flac,.m4a';
      case 'video-to-mp4':
        return '.avi,.mov,.wmv,.mkv';
      case 'merge-pdfs':
      case 'extract-pdf-pages':
        return '.pdf';
      case 'rotate-images':
      case 'resize-images':
        return '.jpg,.jpeg,.png,.gif';
      default:
        return '*';
    }
  };

  // Handle file selection
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const fileArray = Array.from(e.target.files);
      const invalidFiles = fileArray.filter(file => {
        const fileType = file.type.toLowerCase();
        const fileExtension = file.name.split('.').pop()?.toLowerCase();
        
        switch (selectedConversion) {
          case 'pdf-to-image':
            return fileType !== 'application/pdf';
          case 'image-to-pdf':
            return !fileType.startsWith('image/');
          case 'compress-files':
            return !['application/pdf', 'image/jpeg', 'image/png'].includes(fileType);
          case 'audio-to-mp3':
            return !['audio/wav', 'audio/ogg', 'audio/flac', 'audio/mp4'].includes(fileType);
          case 'video-to-mp4':
            return !fileType.startsWith('video/');
          case 'merge-pdfs':
          case 'extract-pdf-pages':
            return fileType !== 'application/pdf';
          case 'rotate-images':
          case 'resize-images':
            return !fileType.startsWith('image/');
          default:
            return false;
        }
      });

      if (invalidFiles.length > 0) {
        toast.error(`Some files are not supported: ${invalidFiles.map(f => f.name).join(', ')}`);
        return;
      }

      setUploadedFiles(fileArray);
      toast.success(`${fileArray.length} file(s) selected`);
    }
  };

  // Handle conversion option selection
  const handleConversionSelect = (conversionId: ConversionType) => {
    setSelectedConversion(conversionId);
    setConversionComplete(false);
  };

  // Start conversion process
  const handleStartConversion = async () => {
    if (!selectedConversion || uploadedFiles.length === 0) {
      toast.error('Please select files to convert');
      return;
    }
    
    setIsConverting(true);
    
    try {
      let convertedBlobs: Blob[] = [];
      
      for (const file of uploadedFiles) {
        try {
          console.log('Starting conversion for file:', file.name);
          console.log('Selected conversion type:', selectedConversion);
          
          switch (selectedConversion) {
            case 'pdf-to-image':
              const images = await convertPDFToImages(file, imageFormat, imageQuality);
              convertedBlobs.push(...images);
              break;
              
            case 'image-to-pdf':
              const pdf = await convertImagesToPDF([file], pageSize, orientation);
              convertedBlobs.push(pdf);
              break;
              
            case 'compress-files':
              const compressedZip = await compressFiles([file], compressionLevel);
              convertedBlobs.push(compressedZip);
              break;
              
            case 'audio-to-mp3':
              console.log('Converting audio file:', file.name);
              const mp3 = await convertAudioToMp3(file);
              convertedBlobs.push(mp3);
              break;
              
            case 'video-to-mp4':
              console.log('Converting video file:', file.name);
              const mp4 = await convertVideoToMp4(file);
              convertedBlobs.push(mp4);
              break;
              
            case 'merge-pdfs':
              if (uploadedFiles.length > 1) {
                const mergedPdf = await mergePDFs(uploadedFiles);
                convertedBlobs = [mergedPdf];
                break;
              }
              throw new Error('Please select multiple PDF files to merge');
              
            case 'extract-pdf-pages':
              if (selectedPages) {
                const pageNumbers = selectedPages
                  .split(',')
                  .map(p => parseInt(p.trim()))
                  .filter(p => !isNaN(p));
                if (pageNumbers.length === 0) throw new Error('Please enter valid page numbers');
                const extractedPdf = await extractPDFPages(file, pageNumbers);
                convertedBlobs.push(extractedPdf);
              } else {
                throw new Error('Please enter page numbers to extract');
              }
              break;
              
            case 'rotate-images':
              const rotatedImage = await rotateImage(file, rotationDegrees);
              convertedBlobs.push(rotatedImage);
              break;
              
            case 'resize-images':
              const resizedImage = await resizeImage(file, maxWidth, maxHeight);
              convertedBlobs.push(resizedImage);
              break;
              
            default:
              throw new Error('Unsupported conversion type');
          }
          
          console.log('Conversion successful for file:', file.name);
        } catch (error) {
          console.error(`Error converting file ${file.name}:`, error);
          toast.error(`Failed to convert ${file.name}: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
      }
      
      if (convertedBlobs.length > 0) {
        console.log('All conversions completed. Total blobs:', convertedBlobs.length);
        setConvertedFiles(convertedBlobs);
        setConversionComplete(true);
        toast.success('Conversion completed successfully!');
      } else {
        throw new Error('No files were converted successfully');
      }
    } catch (error) {
      console.error('Conversion error:', error);
      toast.error(error instanceof Error ? error.message : 'Error during conversion. Please try again.');
    } finally {
      setIsConverting(false);
    }
  };

  // Handle download
  const handleDownload = () => {
    if (convertedFiles.length === 0) return;
    
    if (convertedFiles.length === 1) {
      // Single file download
      const originalName = uploadedFiles[0].name;
      const nameWithoutExt = originalName.substring(0, originalName.lastIndexOf('.'));
      
      const extension = selectedConversion === 'pdf-to-image' ? `.${imageFormat}` :
                       selectedConversion === 'audio-to-mp3' ? '.mp3' :
                       selectedConversion === 'video-to-mp4' ? '.mp4' :
                       selectedConversion === 'compress-files' ? '.zip' :
                       '.pdf';
      
      const newFileName = `${nameWithoutExt}${extension}`;
      downloadBlob(convertedFiles[0], newFileName);
    } else {
      // Multiple files - create a zip
      const zip = new JSZip();
      
      convertedFiles.forEach((blob, index) => {
        let originalName = uploadedFiles[index]?.name || `file_${index + 1}`;
        const nameWithoutExt = originalName.substring(0, originalName.lastIndexOf('.'));
        
        const extension = selectedConversion === 'pdf-to-image' ? `.${imageFormat}` :
                         selectedConversion === 'audio-to-mp3' ? '.mp3' :
                         selectedConversion === 'video-to-mp4' ? '.mp4' :
                         '.pdf';
        
        const newFileName = `${nameWithoutExt}${extension}`;
        zip.file(newFileName, blob);
      });
      
      // Use the first file's name as the zip name if it exists
      const zipName = uploadedFiles[0] 
        ? `${uploadedFiles[0].name.split('.')[0]}_converted.zip`
        : 'converted_files.zip';
      
      zip.generateAsync({ type: 'blob' }).then(content => {
        downloadBlob(content, zipName);
      });
    }
  };

  // Reset conversion
  const handleReset = () => {
    setSelectedConversion(null);
    setUploadedFiles([]);
    setConversionComplete(false);
  };

  // Get selected conversion option
  const selectedOption = selectedConversion 
    ? conversionOptions.find(option => option.id === selectedConversion) 
    : null;

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Convert Files</h1>
          <p className="text-muted-foreground">Change your files to different formats easily</p>
        </div>
      </div>

      {/* Conversion process steps */}
      <div className="relative">
        <div className="absolute left-0 top-1/2 w-full -translate-y-1/2 border-t-2 border-muted"></div>
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 border-t-2 border-primary transition-all duration-300"
          style={{
            width: selectedConversion && uploadedFiles.length && !isConverting && !conversionComplete 
              ? '66%' 
              : selectedConversion && !uploadedFiles.length 
              ? '33%'
              : conversionComplete
              ? '100%'
              : '0%'
          }}
        ></div>
        <ol className="relative z-10 flex justify-between">
          <li className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
            !selectedConversion || selectedConversion 
              ? 'border-primary bg-primary text-primary-foreground' 
              : 'border-muted bg-background'
          }`}>
            1
          </li>
          <li className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
            (selectedConversion && !uploadedFiles.length) || (selectedConversion && uploadedFiles.length) || conversionComplete
              ? 'border-primary bg-primary text-primary-foreground' 
              : 'border-muted bg-background'
          }`}>
            2
          </li>
          <li className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
            (selectedConversion && uploadedFiles.length && !isConverting && !conversionComplete) || conversionComplete
              ? 'border-primary bg-primary text-primary-foreground' 
              : 'border-muted bg-background'
          }`}>
            3
          </li>
          <li className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300 ${
            conversionComplete 
              ? 'border-primary bg-primary text-primary-foreground' 
              : 'border-muted bg-background'
          }`}>
            4
          </li>
        </ol>
      </div>

      {/* Step 1: Select conversion type */}
      {!selectedConversion && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Select Conversion Type</h2>
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {conversionOptions.map((option) => (
              <button
                key={option.id}
                className="flex flex-col items-center rounded-lg border bg-card p-6 text-center transition-all hover:border-primary hover:shadow-md"
                onClick={() => handleConversionSelect(option.id)}
              >
                <div className="mb-4 rounded-full bg-primary/10 p-3">
                  {option.icon}
                </div>
                <h3 className="mb-2 text-lg font-medium">{option.title}</h3>
                <p className="mb-4 text-sm text-muted-foreground">{option.description}</p>
                <div className="mt-auto text-xs text-muted-foreground">
                  <p>Supported: {option.supportedFormats}</p>
                  <p>Output: {option.outputFormat}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Upload files */}
      {selectedConversion && !uploadedFiles.length && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Upload Files</h2>
            <button 
              className="text-sm text-primary hover:underline"
              onClick={handleReset}
            >
              Change conversion
            </button>
          </div>
          
          <div className="rounded-lg border border-dashed p-8">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-primary/10 p-3">
                {selectedOption?.icon}
              </div>
              <h3 className="mb-2 text-lg font-medium">{selectedOption?.title}</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Drag and drop files here or click to browse
              </p>
              <p className="mb-6 text-xs text-muted-foreground">
                Supported formats: {selectedOption?.supportedFormats}
              </p>
              <label className="inline-flex cursor-pointer items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                <Upload className="mr-2 h-4 w-4" />
                Browse Files
                <input 
                  type="file" 
                  className="hidden" 
                  multiple 
                  accept={getAcceptedFileTypes(selectedConversion as ConversionType)}
                  onChange={handleFileSelect} 
                />
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Conversion options */}
      {selectedConversion && uploadedFiles.length > 0 && !isConverting && !conversionComplete && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Conversion Options</h2>
            <button 
              className="text-sm text-primary hover:underline"
              onClick={() => setUploadedFiles([])}
            >
              Change files
            </button>
          </div>
          
          <div className="rounded-lg border bg-card p-6">
            <h3 className="mb-4 text-lg font-medium">Files to Convert</h3>
            <ul className="mb-4 space-y-2">
              {uploadedFiles.map((file, index) => (
                <li key={index} className="flex items-center justify-between rounded-md border bg-background p-3">
                  <div className="flex items-center space-x-3">
                    {selectedOption?.icon}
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
            
            {/* Add More Files button */}
            <div className="mb-6 flex justify-center">
              <label className="inline-flex cursor-pointer items-center justify-center rounded-md border border-primary bg-background px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10">
                <Upload className="mr-2 h-4 w-4" />
                Add More Files
                <input 
                  type="file" 
                  className="hidden" 
                  multiple 
                  accept={getAcceptedFileTypes(selectedConversion as ConversionType)}
                  onChange={(e) => {
                    if (e.target.files) {
                      const newFiles = Array.from(e.target.files);
                      const invalidFiles = newFiles.filter(file => {
                        const fileType = file.type.toLowerCase();
                        
                        switch (selectedConversion) {
                          case 'pdf-to-image':
                            return fileType !== 'application/pdf';
                          case 'image-to-pdf':
                            return !fileType.startsWith('image/');
                          case 'compress-files':
                            return !['application/pdf', 'image/jpeg', 'image/png'].includes(fileType);
                          case 'audio-to-mp3':
                            return !['audio/wav', 'audio/ogg', 'audio/flac', 'audio/mp4'].includes(fileType);
                          case 'video-to-mp4':
                            return !fileType.startsWith('video/');
                          case 'merge-pdfs':
                          case 'extract-pdf-pages':
                            return fileType !== 'application/pdf';
                          case 'rotate-images':
                          case 'resize-images':
                            return !fileType.startsWith('image/');
                          default:
                            return false;
                        }
                      });

                      if (invalidFiles.length > 0) {
                        toast.error(`Some files are not supported: ${invalidFiles.map(f => f.name).join(', ')}`);
                        return;
                      }

                      setUploadedFiles([...uploadedFiles, ...newFiles]);
                      toast.success(`${newFiles.length} more file(s) added`);
                    }
                  }}
                />
              </label>
            </div>
            
            {/* Conversion settings */}
            <div className="mb-6 space-y-4">
              <h3 className="text-lg font-medium">Conversion Settings</h3>
              
              {selectedConversion === "pdf-to-image" && (
                <div className="space-y-2">
                  <label className="block text-sm font-medium">Image Format</label>
                  <select 
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                    value={imageFormat}
                    onChange={(e) => setImageFormat(e.target.value as 'jpg' | 'png')}
                  >
                    <option value="jpg">JPG</option>
                    <option value="png">PNG</option>
                  </select>
                  
                  <label className="block text-sm font-medium">Image Quality</label>
                  <select 
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                    value={imageQuality}
                    onChange={(e) => setImageQuality(e.target.value as 'high' | 'medium' | 'low')}
                  >
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              )}
              
              {selectedConversion === "image-to-pdf" && (
                <div className="space-y-2">
                  <label className="block text-sm font-medium">Page Size</label>
                  <select 
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                    value={pageSize}
                    onChange={(e) => setPageSize(e.target.value as 'a4' | 'letter' | 'legal')}
                  >
                    <option value="a4">A4</option>
                    <option value="letter">Letter</option>
                    <option value="legal">Legal</option>
                  </select>
                  
                  <label className="block text-sm font-medium">Orientation</label>
                  <select 
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                    value={orientation}
                    onChange={(e) => setOrientation(e.target.value as 'portrait' | 'landscape')}
                  >
                    <option value="portrait">Portrait</option>
                    <option value="landscape">Landscape</option>
                  </select>
                </div>
              )}
              
              {selectedConversion === "compress-files" && (
                <div className="space-y-2">
                  <label className="block text-sm font-medium">Compression Level</label>
                  <select 
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                    value={compressionLevel}
                    onChange={(e) => setCompressionLevel(e.target.value as 'high' | 'medium' | 'low')}
                  >
                    <option value="high">High (smaller file size)</option>
                    <option value="medium">Medium (balanced)</option>
                    <option value="low">Low (better quality)</option>
                  </select>
                </div>
              )}
              
              {selectedConversion === "extract-pdf-pages" && (
                <div className="space-y-2">
                  <label className="block text-sm font-medium">Page Numbers</label>
                  <input
                    type="text"
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                    placeholder="e.g., 1,2,3 or 1-3"
                    value={selectedPages}
                    onChange={(e) => setSelectedPages(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">Enter page numbers separated by commas</p>
                </div>
              )}
              
              {selectedConversion === "rotate-images" && (
                <div className="space-y-2">
                  <label className="block text-sm font-medium">Rotation Angle</label>
                  <select
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                    value={rotationDegrees}
                    onChange={(e) => setRotationDegrees(Number(e.target.value))}
                  >
                    <option value="90">90 degrees</option>
                    <option value="180">180 degrees</option>
                    <option value="270">270 degrees</option>
                  </select>
                </div>
              )}
              
              {selectedConversion === "resize-images" && (
                <div className="space-y-2">
                  <label className="block text-sm font-medium">Maximum Width (pixels)</label>
                  <input
                    type="number"
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                    value={maxWidth}
                    onChange={(e) => setMaxWidth(Number(e.target.value))}
                  />
                  
                  <label className="block text-sm font-medium">Maximum Height (pixels)</label>
                  <input
                    type="number"
                    className="w-full rounded-md border border-input bg-background px-3 py-2"
                    value={maxHeight}
                    onChange={(e) => setMaxHeight(Number(e.target.value))}
                  />
                </div>
              )}
            </div>
            
            <button
              className="inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              onClick={handleStartConversion}
            >
              <FileCog className="mr-2 h-4 w-4" />
              Start Conversion
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Converting */}
      {isConverting && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Converting Files</h2>
          <div className="rounded-lg border bg-card p-8">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-primary/10 p-3">
                <RefreshCw className="h-8 w-8 animate-spin text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-medium">Converting your files...</h3>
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

      {/* Step 5: Conversion complete */}
      {conversionComplete && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Conversion Complete</h2>
          <div className="rounded-lg border bg-card p-8">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-green-100 p-3 dark:bg-green-900">
                <Check className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="mb-2 text-lg font-medium">Your files have been converted successfully!</h3>
              <p className="mb-6 text-sm text-muted-foreground">
                {uploadedFiles.length} file{uploadedFiles.length !== 1 ? 's' : ''} converted to {selectedOption?.outputFormat}
              </p>
              
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                  onClick={handleDownload}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download {convertedFiles.length > 1 ? 'All' : ''}
                </button>
                <button
                  className="inline-flex items-center justify-center rounded-md bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary/80"
                  onClick={handleReset}
                >
                  Convert More Files
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 