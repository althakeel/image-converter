import React, { useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import JSZip from 'jszip';
import '../styles/PDFConverter.css';
import logo from '../assets/Asset 1@6x.png';

// Set up the worker - use a reliable CDN
if (typeof window !== 'undefined' && 'Worker' in window) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/4.0.379/pdf.worker.min.js`;
}

const PDFConverter = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [converting, setConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [downloadLinks, setDownloadLinks] = useState([]);
  const [error, setError] = useState('');
  const [previewImages, setPreviewImages] = useState([]);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file);
      setError('');
      setDownloadLinks([]);
      setPreviewImages([]);
      setProgress(0);
    } else {
      setError('Please select a valid PDF file');
      setSelectedFile(null);
    }
  };

  const convertPDFToPNG = async () => {
    if (!selectedFile) {
      setError('Please select a PDF file first');
      return;
    }

    setConverting(true);
    setError('');
    setDownloadLinks([]);
    setPreviewImages([]);
    setProgress(0);

    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const totalPages = pdf.numPages;
      const newDownloadLinks = [];
      const newPreviews = [];
      let completedCount = 0;

      for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
        const page = await pdf.getPage(pageNum);
        const scale = 2; // Higher scale for better quality
        const viewport = page.getViewport({ scale });

        // Create canvas
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        // Render page to canvas
        await page.render({
          canvasContext: context,
          viewport: viewport,
        }).promise;

        // Convert canvas to PNG blob and create preview
        canvas.toBlob((blob) => {
          const url = URL.createObjectURL(blob);
          const fileName = `${selectedFile.name.replace('.pdf', '')}_page_${pageNum}.png`;
          
          newDownloadLinks.push({ url, fileName, blob });
          newPreviews.push({ url, fileName, pageNum });
          completedCount++;

          // Update state when all conversions are done
          if (completedCount === totalPages) {
            setDownloadLinks(newDownloadLinks);
            setPreviewImages(newPreviews.sort((a, b) => a.pageNum - b.pageNum));
          }
        }, 'image/png');

        // Update progress
        setProgress(Math.round((pageNum / totalPages) * 100));
      }
    } catch (err) {
      setError(`Conversion error: ${err.message}`);
      console.error('PDF conversion error:', err);
    } finally {
      setConverting(false);
    }
  };

  const downloadImage = (url, fileName) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadAsZip = async () => {
    if (downloadLinks.length === 0) return;

    const zip = new JSZip();
    
    // Create a Promise for each image fetch
    const fetchPromises = downloadLinks.map(async ({ url, fileName }) => {
      const response = await fetch(url);
      const blob = await response.blob();
      zip.file(fileName, blob);
    });

    await Promise.all(fetchPromises);

    // Generate the zip file
    const content = await zip.generateAsync({ type: 'blob' });
    const zipUrl = URL.createObjectURL(content);
    
    const link = document.createElement('a');
    link.href = zipUrl;
    link.download = `${selectedFile.name.replace('.pdf', '')}_converted.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(zipUrl);
  };

  const downloadAll = () => {
    if (downloadLinks.length > 1) {
      downloadAsZip();
    } else if (downloadLinks.length === 1) {
      downloadImage(downloadLinks[0].url, downloadLinks[0].fileName);
    }
  };

  return (
    <div className="converter-container">
      <div className="converter-card">
        <div className="header">
          <img src={logo} alt="Logo" className="logo" />
          <h1>PDF to PNG Converter</h1>
        </div>
        <p className="subtitle">Convert your PDF documents to PNG images instantly</p>

        <div className="upload-section">
          <label className="upload-label">
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileSelect}
              disabled={converting}
              className="file-input"
            />
            <span className="upload-text">
              {selectedFile ? selectedFile.name : 'Click to select PDF file'}
            </span>
          </label>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button
          onClick={convertPDFToPNG}
          disabled={!selectedFile || converting}
          className="convert-button"
        >
          {converting ? 'Converting...' : 'Convert to PNG'}
        </button>

        {converting && (
          <div className="progress-section">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="progress-text">{progress}% Complete</p>
          </div>
        )}

        {downloadLinks.length > 0 && (
          <div className="results-section">
            <h3>Converted Images ({downloadLinks.length})</h3>
            
            <div className="preview-grid">
              {previewImages.map((preview, index) => (
                <div key={index} className="preview-card">
                  <img src={preview.url} alt={preview.fileName} className="preview-image" />
                  <p className="preview-page">Page {preview.pageNum}</p>
                  <button
                    onClick={() => downloadImage(preview.url, preview.fileName)}
                    className="preview-download-btn"
                  >
                    Download
                  </button>
                </div>
              ))}
            </div>

            <div className="download-section">
              <button onClick={downloadAll} className="download-all-button">
                {downloadLinks.length > 1 ? '📦 Download All as ZIP' : '💾 Download Image'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PDFConverter;
