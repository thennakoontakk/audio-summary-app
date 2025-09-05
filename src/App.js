import React, { useState } from "react";
import "./App.css";
import "./styles/global.css";
import FileUpload from "./components/FileUpload";
import Summary from "./components/Summary";
import ProcessingAnimation from "./components/ProcessingAnimation";
import axios from "axios";

function App() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [summaryData, setSummaryData] = useState(null);

  const handleFileUpload = async (file) => {
    setIsProcessing(true);
    setSummaryData(null);

    try {
      console.log("Uploading file:", file.name);

      const formData = new FormData();
      formData.append("file", file);

      // 🔥 Call Flask backend
      const res = await axios.post(
        "http://127.0.0.1:5000/summarize-audio",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      // Flask returns: { transcript, summary }
      const { transcript, summary } = res.data;

      // Format into your Summary component's expected shape
      const formattedData = {
        title: file.name.replace(/\.[^/.]+$/, ""), // remove file extension
        duration: "N/A", // Flask doesn't return duration yet
        mainPoints: summary.split(". ").filter((p) => p.length > 5), // break summary into points
        transcript: transcript,
      };

      setSummaryData(formattedData);
    } catch (error) {
      console.error("Error processing file:", error);
      setSummaryData({
        title: "Error",
        duration: "N/A",
        mainPoints: ["Error processing the audio file. Please try again."],
        transcript: "",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">Audio Summarizer</h1>
          <p className="app-description">
            Upload an audio file to get an AI-generated summary
          </p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {!isProcessing && !summaryData && (
            <FileUpload
              onFileUpload={handleFileUpload}
              isProcessing={isProcessing}
            />
          )}

          {isProcessing && <ProcessingAnimation />}

          {!isProcessing && summaryData && <Summary data={summaryData} />}
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>
            &copy; {new Date().getFullYear()} Audio Summarizer | All rights
            reserved
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
