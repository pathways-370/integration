import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
}

export default function Archive() {
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<UploadedFile[]>([]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    addFiles(droppedFiles);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      addFiles(selectedFiles);
    }
  };

  const addFiles = (newFiles: File[]) => {
    const validFiles = newFiles.filter(file => {
      const extension = file.name.toLowerCase().split('.').pop();
      return extension === 'pdf' || extension === 'png' || extension === 'jpg' || extension === 'jpeg';
    });

    const uploadedFiles = validFiles.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      type: file.type,
    }));

    setFiles([...files, ...uploadedFiles]);
  };

  const removeFile = (id: string) => {
    setFiles(files.filter(f => f.id !== id));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleNext = () => {
    if (files.length >= 3) {
      navigate("/categorize");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1 px-8 md:px-20 py-12 md:py-20 flex flex-col gap-10">
        <div className="flex flex-col gap-2.5">
          <p className="text-2xl leading-8">
            Welcome to the audio walk studio - your AI-assisted tool for creating custom audio walks.
            Please upload at least 3-10 resources to get started.
          </p>
          <p className="text-2xl leading-8">
            If you wish to anonymize your data or limit visibility, you will be able to choose to do
            so before publishing.
          </p>
          <a
            href="#"
            className="text-lg underline py-2.5 inline-block w-fit hover:text-primary-dark"
          >
            What's about to happen?
          </a>
        </div>

        <div
          className={`border-4 border-dashed rounded-2xl px-8 md:px-96 py-16 flex flex-col items-center gap-10 transition-colors cursor-pointer ${
            isDragging ? "border-secondary-dark bg-secondary-dark/5" : "border-secondary-dark"
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => document.getElementById('file-input')?.click()}
        >
          <svg
            className="w-24 h-24"
            viewBox="0 0 96 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath="url(#clip0)">
              <path
                d="M56 8H24C19.6 8 16.04 11.6 16.04 16L16 80C16 84.4 19.56 88 23.96 88H72C76.4 88 80 84.4 80 80V32L56 8ZM72 80H24V16H52V36H72V80ZM32 60.04L37.64 65.68L44 59.36V76H52V59.36L58.36 65.72L64 60.04L48.04 44L32 60.04Z"
                fill="#F3843C"
              />
            </g>
            <defs>
              <clipPath id="clip0">
                <rect width="96" height="96" fill="white" />
              </clipPath>
            </defs>
          </svg>
          <p className="text-2xl text-center max-w-md w-full">Upload PDF and image files here</p>
          <input
            id="file-input"
            type="file"
            multiple
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={handleFileInput}
            className="hidden"
          />
        </div>

        {files.length > 0 && (
          <div className="flex flex-col gap-4">
            <h3 className="text-2xl font-bold">Uploaded Files ({files.length})</h3>
            <div className="space-y-3">
              {files.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg bg-gray-50"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-lg">{file.name}</p>
                    <p className="text-sm text-gray-600">{formatFileSize(file.size)}</p>
                  </div>
                  <button
                    onClick={() => removeFile(file.id)}
                    className="ml-4 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md transition-colors"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {files.length < 3 && (
          <p className="text-lg text-gray-600">
            Upload at least {3 - files.length} more file{3 - files.length !== 1 ? 's' : ''} to continue
          </p>
        )}

        <div className="flex justify-end">
          <button
            onClick={handleNext}
            disabled={files.length < 3}
            className={`px-10 py-5 font-bold text-2xl rounded-2xl border-2 transition-colors ${
              files.length >= 3
                ? "bg-primary-dark text-text-light border-primary-dark hover:bg-primary-dark/90"
                : "bg-gray-300 text-gray-500 border-gray-300 cursor-not-allowed"
            }`}
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
}
