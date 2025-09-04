import React, { useState, useRef, useCallback } from 'react';
import './FileUpload.css';

const FileUpload = ({ onFileUpload, isProcessing }) => {
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (selectedFile) => {
    setError('');
    
    if (!selectedFile) {
      setFile(null);
      return;
    }
    
    // Check if file is an audio file
    if (!selectedFile.type.startsWith('audio/')) {
      setError('Please select an audio file (MP3 recommended)');
      setFile(null);
      return;
    }
    
    setFile(selectedFile);
  };

  const handleInputChange = (e) => {
    handleFileChange(e.target.files[0]);
  };

  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isProcessing) return;
    setIsDragging(true);
  }, [isProcessing]);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isProcessing) return;
    setIsDragging(true);
  }, [isProcessing]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (isProcessing) return;
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  }, [isProcessing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!file) {
      setError('Please select a file first');
      return;
    }
    
    onFileUpload(file);
  };

  const openFileDialog = () => {
    if (isProcessing) return;
    fileInputRef.current.click();
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' bytes';
    else if (bytes < 1048576) return (bytes / 1024).toFixed(2) + ' KB';
    else return (bytes / 1048576).toFixed(2) + ' MB';
  };

  return (
    <div className="upload-container">
      <h2 className="upload-title">Upload Your Audio</h2>
      <p className="upload-subtitle">Upload an MP3 file to generate a summary</p>
      
      <form onSubmit={handleSubmit} className="upload-form">
        <div 
          className={`dropzone ${isDragging ? 'dropzone-active' : ''} ${isProcessing ? 'dropzone-disabled' : ''}`}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={openFileDialog}
        >
          <input
            type="file"
            onChange={handleInputChange}
            accept="audio/*"
            disabled={isProcessing}
            ref={fileInputRef}
            className="file-input"
          />
          
          <div className="dropzone-content">
            <div className="upload-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 16L12 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M9 11L12 8 15 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M8 16H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M3 20H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="dropzone-text">
              {isDragging ? (
                <span>Drop your audio file here</span>
              ) : (
                <span>
                  <span className="dropzone-highlight">Click to upload</span> or drag and drop
                </span>
              )}
              <p className="dropzone-hint">MP3, WAV, or other audio formats</p>
            </div>
          </div>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        {file && (
          <div className="file-preview">
            <div className="file-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18V6L21 12L9 18Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="file-info">
              <div className="file-name">{file.name}</div>
              <div className="file-meta">{formatFileSize(file.size)} • {file.type.split('/')[1].toUpperCase()}</div>
            </div>
            <button 
              type="button" 
              className="file-remove" 
              onClick={(e) => {
                e.stopPropagation();
                setFile(null);
              }}
              disabled={isProcessing}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        )}
        
        <button 
          type="submit" 
          className={`submit-button ${!file || isProcessing ? 'submit-button-disabled' : ''}`}
          disabled={!file || isProcessing}
        >
          {isProcessing ? 'Processing...' : 'Generate Summary'}
        </button>
      </form>
    </div>
  );
};

export default FileUpload;