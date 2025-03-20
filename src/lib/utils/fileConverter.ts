"use client";

import { PDFDocument } from 'pdf-lib';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { createFFmpeg, fetchFile, FFmpeg } from '@ffmpeg/ffmpeg';

let ffmpeg: FFmpeg | null = null;
let ffmpegLoadPromise: Promise<FFmpeg> | null = null;

async function loadFFmpeg() {
  if (ffmpeg) return ffmpeg;
  
  if (ffmpegLoadPromise) {
    return ffmpegLoadPromise;
  }

  ffmpegLoadPromise = (async () => {
    try {
      ffmpeg = createFFmpeg({
        log: true,
        corePath: '/ffmpeg-core.js',
        workerPath: '/ffmpeg-core.worker.js',
      });
      
      console.log('Loading FFmpeg...');
      await ffmpeg.load();
      console.log('FFmpeg loaded successfully');
      return ffmpeg;
    } catch (error) {
      console.error('Error loading FFmpeg:', error);
      ffmpegLoadPromise = null;
      ffmpeg = null;
      throw new Error('Failed to load FFmpeg: ' + (error instanceof Error ? error.message : 'Unknown error'));
    }
  })();

  return ffmpegLoadPromise;
}

// Convert PDF to Images
export async function convertPDFToImages(
  file: File, 
  format: 'jpg' | 'png' = 'jpg', 
  quality: 'high' | 'medium' | 'low' = 'high'
): Promise<Blob[]> {
  try {
    const ffmpegInstance = await loadFFmpeg();
    if (!ffmpegInstance) throw new Error('FFmpeg not initialized');

    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    const pageCount = pdfDoc.getPageCount();
    
    // Save PDF to FFmpeg file system
    const inputFileName = 'input.pdf';
    ffmpegInstance.FS('writeFile', inputFileName, new Uint8Array(arrayBuffer));
    
    const images: Blob[] = [];
    
    // Quality settings for FFmpeg
    const qualityValue = quality === 'high' ? '95' : quality === 'medium' ? '85' : '70';
    
    // Extract each page as an image
    for (let i = 0; i < pageCount; i++) {
      const outputFileName = `output_${i}.${format}`;
      
      // Use FFmpeg to render PDF page to image
      await ffmpegInstance.run(
        '-i', inputFileName,
        '-f', 'image2',
        '-page', `${i+1}`,
        '-q:v', qualityValue,
        outputFileName
      );
      
      // Read the output file
      try {
        const data = ffmpegInstance.FS('readFile', outputFileName);
        const blob = new Blob([new Uint8Array(data.buffer)], { 
          type: format === 'jpg' ? 'image/jpeg' : 'image/png' 
        });
        images.push(blob);
        
        // Clean up output file
        ffmpegInstance.FS('unlink', outputFileName);
      } catch (error) {
        console.error(`Error processing page ${i+1}:`, error);
      }
    }
    
    // Clean up input file
    try {
      ffmpegInstance.FS('unlink', inputFileName);
    } catch (e) {
      console.warn('Cleanup warning:', e);
    }
    
    if (images.length === 0) {
      // Fallback method if FFmpeg fails
      const pdfData = await file.arrayBuffer();
      const pdf = await PDFDocument.load(pdfData);
      
      for (let i = 0; i < pdf.getPageCount(); i++) {
        // Create a new document with just this page
        const singlePagePdf = await PDFDocument.create();
        const [copiedPage] = await singlePagePdf.copyPages(pdf, [i]);
        singlePagePdf.addPage(copiedPage);
        
        // Convert to data URL (this is a simple approach but not ideal)
        const pdfBytes = await singlePagePdf.saveAsBase64();
        const base64Data = `data:application/pdf;base64,${pdfBytes}`;
        
        const response = await fetch(base64Data);
        const blob = await response.blob();
        images.push(blob);
      }
    }
    
    return images;
  } catch (error) {
    console.error('Error in PDF to image conversion:', error);
    throw new Error('Failed to convert PDF to images: ' + (error instanceof Error ? error.message : 'Unknown error'));
  }
}

// Convert Images to PDF
export async function convertImagesToPDF(
  files: File[],
  pageSize: 'a4' | 'letter' | 'legal' = 'a4',
  orientation: 'portrait' | 'landscape' = 'portrait'
): Promise<Blob> {
  const pdfDoc = await PDFDocument.create();
  
  // Set page dimensions based on page size and orientation
  const dimensions = {
    a4: { width: 595, height: 842 },
    letter: { width: 612, height: 792 },
    legal: { width: 612, height: 1008 }
  };
  
  let pageWidth = dimensions[pageSize].width;
  let pageHeight = dimensions[pageSize].height;
  
  // Swap dimensions for landscape orientation
  if (orientation === 'landscape') {
    const temp = pageWidth;
    pageWidth = pageHeight;
    pageHeight = temp;
  }
  
  for (const file of files) {
    const imageBytes = await file.arrayBuffer();
    let image;
    
    if (file.type.includes('png')) {
      image = await pdfDoc.embedPng(imageBytes);
    } else {
      image = await pdfDoc.embedJpg(imageBytes);
    }
    
    const page = pdfDoc.addPage([pageWidth, pageHeight]);
    
    // Calculate scaling to fit image properly on page
    const { width: imgWidth, height: imgHeight } = image;
    const scaleFactor = Math.min(
      (pageWidth - 40) / imgWidth,
      (pageHeight - 40) / imgHeight
    );
    
    const scaledWidth = imgWidth * scaleFactor;
    const scaledHeight = imgHeight * scaleFactor;
    
    // Center the image on the page
    const x = (pageWidth - scaledWidth) / 2;
    const y = (pageHeight - scaledHeight) / 2;
    
    page.drawImage(image, {
      x,
      y,
      width: scaledWidth,
      height: scaledHeight,
    });
  }
  
  const pdfBytes = await pdfDoc.save();
  return new Blob([pdfBytes], { type: 'application/pdf' });
}

// Audio conversion function
export async function convertAudioToMp3(file: File): Promise<Blob> {
  console.log('Starting audio conversion...');
  try {
    const ffmpegInstance = await loadFFmpeg();
    if (!ffmpegInstance) throw new Error('FFmpeg not initialized');

    const inputFileName = 'input' + Date.now();
    const outputFileName = 'output' + Date.now() + '.mp3';

    console.log('Writing input file...');
    ffmpegInstance.FS('writeFile', inputFileName, await fetchFile(file));

    console.log('Starting conversion...');
    await ffmpegInstance.run('-i', inputFileName, '-vn', '-ar', '44100', '-ac', '2', '-b:a', '192k', outputFileName);

    console.log('Reading output file...');
    const data = ffmpegInstance.FS('readFile', outputFileName);

    // Clean up
    try {
      ffmpegInstance.FS('unlink', inputFileName);
      ffmpegInstance.FS('unlink', outputFileName);
    } catch (e) {
      console.warn('Cleanup warning:', e);
    }

    console.log('Conversion completed successfully');
    // Fix type issue by ensuring we have an ArrayBuffer
    return new Blob([new Uint8Array(data.buffer)], { type: 'audio/mp3' });
  } catch (error) {
    console.error('Error in audio conversion:', error);
    throw new Error('Failed to convert audio file: ' + (error instanceof Error ? error.message : 'Unknown error'));
  }
}

// Video conversion function
export async function convertVideoToMp4(file: File): Promise<Blob> {
  console.log('Starting video conversion...');
  try {
    const ffmpegInstance = await loadFFmpeg();
    if (!ffmpegInstance) throw new Error('FFmpeg not initialized');

    const inputFileName = 'input' + Date.now();
    const outputFileName = 'output' + Date.now() + '.mp4';

    console.log('Writing input file...');
    ffmpegInstance.FS('writeFile', inputFileName, await fetchFile(file));

    console.log('Starting conversion...');
    await ffmpegInstance.run(
      '-i', inputFileName,
      '-c:v', 'libx264',
      '-preset', 'ultrafast',  // Faster conversion
      '-crf', '28',           // Lower quality for faster conversion
      '-c:a', 'aac',
      '-b:a', '128k',
      outputFileName
    );

    console.log('Reading output file...');
    const data = ffmpegInstance.FS('readFile', outputFileName);

    // Clean up
    try {
      ffmpegInstance.FS('unlink', inputFileName);
      ffmpegInstance.FS('unlink', outputFileName);
    } catch (e) {
      console.warn('Cleanup warning:', e);
    }

    console.log('Conversion completed successfully');
    // Fix type issue by ensuring we have an ArrayBuffer
    return new Blob([new Uint8Array(data.buffer)], { type: 'video/mp4' });
  } catch (error) {
    console.error('Error in video conversion:', error);
    throw new Error('Failed to convert video file: ' + (error instanceof Error ? error.message : 'Unknown error'));
  }
}

// Compress Files
export async function compressFiles(files: File[], compressionLevel: 'high' | 'medium' | 'low' = 'medium'): Promise<Blob> {
  const zip = new JSZip();
  
  for (const file of files) {
    zip.file(file.name, file);
  }
  
  const options = {
    type: 'blob' as const,
    compression: 'DEFLATE' as const,
    compressionOptions: {
      level: compressionLevel === 'high' ? 9 : compressionLevel === 'medium' ? 6 : 3
    }
  };
  
  return await zip.generateAsync(options);
}

// Merge PDFs
export async function mergePDFs(files: File[]): Promise<Blob> {
  const mergedPdf = await PDFDocument.create();
  
  for (const file of files) {
    const pdfBytes = await file.arrayBuffer();
    const pdf = await PDFDocument.load(pdfBytes);
    const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    copiedPages.forEach((page) => mergedPdf.addPage(page));
  }
  
  const mergedPdfBytes = await mergedPdf.save();
  return new Blob([mergedPdfBytes], { type: 'application/pdf' });
}

// Extract PDF Pages
export async function extractPDFPages(file: File, pageNumbers: number[]): Promise<Blob> {
  const pdfBytes = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(pdfBytes);
  const newPdf = await PDFDocument.create();
  
  for (const pageNumber of pageNumbers) {
    if (pageNumber <= pdfDoc.getPageCount()) {
      const [copiedPage] = await newPdf.copyPages(pdfDoc, [pageNumber - 1]);
      newPdf.addPage(copiedPage);
    }
  }
  
  const newPdfBytes = await newPdf.save();
  return new Blob([newPdfBytes], { type: 'application/pdf' });
}

// Rotate Images
export async function rotateImage(file: File, degrees: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      canvas.width = img.height;
      canvas.height = img.width;
      
      if (ctx) {
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((degrees * Math.PI) / 180);
        ctx.drawImage(img, -img.width / 2, -img.height / 2);
        
        canvas.toBlob((blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('Failed to create image blob'));
          }
        }, file.type);
      } else {
        reject(new Error('Failed to get canvas context'));
      }
    };
    
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = URL.createObjectURL(file);
  });
}

// Resize Images
export async function resizeImage(file: File, maxWidth: number, maxHeight: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      let width = img.width;
      let height = img.height;
      
      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }
      
      if (height > maxHeight) {
        width = (width * maxHeight) / height;
        height = maxHeight;
      }
      
      canvas.width = width;
      canvas.height = height;
      
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        
        canvas.toBlob((blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('Failed to create image blob'));
          }
        }, file.type);
      } else {
        reject(new Error('Failed to get canvas context'));
      }
    };
    
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = URL.createObjectURL(file);
  });
}

// Download helper function
export function downloadBlob(blob: Blob, fileName: string) {
  saveAs(blob, fileName);
} 