import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { useAppContext } from "../context/AppContext";

type FileStatus = "empty" | "pass" | "fail";

interface ArchiveFile {
  id: string;
  name: string;
  selected: boolean;
  status: FileStatus;
}

export default function Archive() {
  const navigate = useNavigate();
  const { archiveFiles, setArchiveFiles } = useAppContext();
  const [files, setFiles] = useState<ArchiveFile[]>(archiveFiles || []);

  const removeFile = (id: string) => {
    const updatedFiles = files.filter((f) => f.id !== id);
    setFiles(updatedFiles);
    setArchiveFiles(updatedFiles);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map((file, idx) => ({
        id: `file-${Date.now()}-${idx}`,
        name: file.name,
        selected: false,
        status: "empty" as FileStatus,
      }));
      const updatedFiles = [...files, ...newFiles];
      setFiles(updatedFiles);
      setArchiveFiles(updatedFiles);
    }
  };

  const handleNext = () => {
    if (files.length >= 3) {
      setArchiveFiles(files);
      navigate("/categorize");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1 px-8 md:px-20 py-12 md:py-20 flex flex-col gap-10">
        <div className="flex flex-col gap-2.5">
          <p className="text-2xl leading-8">
            Welcome to the audio walk studio - your AI-assisted tool for
            creating custom audio walks. Please upload at least 3-10 resources
            to get started.
          </p>
          <p className="text-2xl leading-8">
            If you wish to anonymize your data or limit visibility, you will be
            able to choose to do so before publishing.
          </p>
          <a
            href="#"
            className="text-lg underline py-2.5 inline-block w-fit hover:text-primary-dark"
          >
            What's about to happen?
          </a>
        </div>

        <div className="flex flex-col gap-2.5">
          <label
            htmlFor="file-upload"
            className="border-4 border-dashed border-secondary-dark rounded-2xl p-5 flex flex-col items-center justify-center gap-1.5 cursor-pointer hover:bg-secondary-light/30 transition-colors"
          >
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <g clipPath="url(#clip0)">
                <path
                  d="M21 3H9C7.35 3 6.015 4.35 6.015 6L6 30C6 31.65 7.335 33 8.985 33H27C28.65 33 30 31.65 30 30V12L21 3ZM27 30H9V6H19.5V13.5H27V30ZM12 22.515L14.115 24.63L16.5 22.26V28.5H19.5V22.26L21.885 24.645L24 22.515L18.015 16.5L12 22.515Z"
                  fill="#F3843C"
                />
              </g>
            </svg>
            <p className="text-lg text-center">Add more files</p>
            <input
              id="file-upload"
              type="file"
              multiple
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          {files.map((file) => (
            <div
              key={file.id}
              className="flex items-center justify-between p-10 bg-white rounded-2xl"
              style={{ border: "4px solid rgba(190, 204, 232, 1)" }}
            >
              <div className="flex items-center gap-5 flex-1">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    backgroundColor:
                      file.status === "pass"
                        ? "#A3C319"
                        : file.status === "fail"
                          ? "#F3843C"
                          : "transparent",
                    border:
                      file.status === "empty" ? "2px solid #D9D9D9" : "none",
                  }}
                >
                  {file.status === "pass" && (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M1 8L5 13L15 3"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {file.status === "fail" && (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle cx="8" cy="6" r="1.5" fill="white" />
                      <rect
                        x="7"
                        y="9"
                        width="2"
                        height="4"
                        rx="1"
                        fill="white"
                      />
                    </svg>
                  )}
                </div>
                <span className="text-xl" style={{ color: "#2e2d2d" }}>
                  {file.name}
                </span>
              </div>

              <button onClick={() => removeFile(file.id)}>
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                  <path
                    d="M27 9L9 27M9 9L27 27"
                    stroke="#1A0089"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>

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
