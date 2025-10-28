import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";

export default function Archive() {
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = useState(false);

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
    // Handle file drop
  };

  const handleNext = () => {
    navigate("/categorize");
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
          className={`border-4 border-dashed rounded-2xl px-8 md:px-96 py-16 flex flex-col items-center gap-10 transition-colors ${
            isDragging ? "border-secondary-dark bg-secondary-dark/5" : "border-secondary-dark"
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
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
          <p className="text-2xl text-center max-w-md">Upload PDF and image files here</p>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleNext}
            className="px-10 py-5 bg-primary-dark text-text-light font-bold text-2xl rounded-2xl border-2 border-primary-dark hover:bg-primary-dark/90 transition-colors"
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
}
