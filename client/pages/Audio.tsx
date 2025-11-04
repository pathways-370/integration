import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { VersionSection } from "../components/VersionSection";
import { useAppContext } from "../context/AppContext";

export default function Audio() {
  const navigate = useNavigate();
  const { versions, setVersions } = useAppContext();

  const handleAddVersion = () => {
    const newVersionNumber = Math.max(...versions) + 1;
    setVersions([...versions, newVersionNumber]);
  };

  const handleDeleteVersion = (versionNumber: number) => {
    setVersions(versions.filter((v) => v !== versionNumber));
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1 px-8 md:px-20 py-12 md:py-20 flex flex-col gap-10">
        <div className="flex flex-col gap-2.5">
          <p className="text-xl sm:text-2xl leading-8">
            Congratulations! You've just created a custom audio walk. To listen
            to it, just click play.
          </p>
          <p className="text-xl sm:text-2xl leading-8">
            To customize your audio walk further, you can set the narration
            style and voice to generate a new transcript. You can also open the
            transcript and edit the text directly. Once you're satisfied with
            your transcript, go ahead and click the 'Remix' button.
          </p>
          <p className="text-xl sm:text-2xl leading-8">
            You can also create multiple versions of your audio walk by clicking
            'Add New Version.'
          </p>
        </div>

        <div className="flex flex-col items-center gap-2.5">
          <div className="flex items-center gap-5">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-center">
              370 Jay Street
            </h2>
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <g clipPath="url(#clip0)">
                <path
                  d="M28.7099 19.41C28.7699 18.96 28.7999 18.495 28.7999 18C28.7999 17.52 28.7699 17.04 28.6949 16.59L31.7399 14.22C32.0099 14.01 32.0849 13.605 31.9199 13.305L29.0399 8.32498C28.8599 7.99498 28.4849 7.88998 28.1549 7.99498L24.5699 9.43498C23.8199 8.86498 23.0249 8.38498 22.1399 8.02498L21.5999 4.21498C21.5399 3.85498 21.2399 3.59998 20.8799 3.59998H15.1199C14.7599 3.59998 14.4749 3.85498 14.4149 4.21498L13.8749 8.02498C12.9899 8.38498 12.1799 8.87998 11.4449 9.43498L7.85992 7.99498C7.52992 7.87498 7.15492 7.99498 6.97492 8.32498L4.10992 13.305C3.92992 13.62 3.98992 14.01 4.28992 14.22L7.33492 16.59C7.25992 17.04 7.19992 17.535 7.19992 18C7.19992 18.465 7.22992 18.96 7.30492 19.41L4.25992 21.78C3.98992 21.99 3.91492 22.395 4.07992 22.695L6.95992 27.675C7.13992 28.005 7.51492 28.11 7.84492 28.005L11.4299 26.565C12.1799 27.135 12.9749 27.615 13.8599 27.975L14.3999 31.785C14.4749 32.145 14.7599 32.4 15.1199 32.4H20.8799C21.2399 32.4 21.5399 32.145 21.5849 31.785L22.1249 27.975C23.0099 27.615 23.8199 27.135 24.5549 26.565L28.1399 28.005C28.4699 28.125 28.8449 28.005 29.0249 27.675L31.9049 22.695C32.0849 22.365 32.0099 21.99 31.7249 21.78L28.7099 19.41ZM17.9999 23.4C15.0299 23.4 12.5999 20.97 12.5999 18C12.5999 15.03 15.0299 12.6 17.9999 12.6C20.9699 12.6 23.3999 15.03 23.3999 18C23.3999 20.97 20.9699 23.4 17.9999 23.4Z"
                  fill="#1A0089"
                />
              </g>
            </svg>
          </div>
          <p className="text-base sm:text-lg">Created by: Your Name</p>
        </div>

        {versions.map((versionNumber) => (
          <VersionSection
            key={versionNumber}
            versionNumber={versionNumber}
            onDelete={() => handleDeleteVersion(versionNumber)}
            isMultipleVersions={versions.length > 1}
          />
        ))}

        <button
          onClick={handleAddVersion}
          className="w-full max-w-5xl mx-auto border-4 border-dashed border-secondary-dark rounded-2xl p-5 flex items-center justify-center gap-7 cursor-pointer hover:bg-secondary-dark/5 transition-colors"
        >
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path
              d="M18 7.5V28.5M7.5 18H28.5"
              stroke="#F3843C"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-xl sm:text-2xl font-bold text-secondary-text">
            Add New Version
          </span>
        </button>

        <div className="flex justify-center items-start pt-10 flex-wrap gap-5 sm:gap-0 sm:justify-between sm:items-center sm:flex-nowrap">
          <button
            onClick={() => navigate("/studio")}
            className="px-5 sm:px-10 py-3 sm:py-5 bg-white text-primary-dark font-bold text-lg sm:text-2xl rounded-2xl border-2 border-primary-dark hover:bg-gray-50 transition-colors flex items-center justify-center gap-5 w-full sm:w-auto"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M11 1.55228C11.1751 1.37719 11.383 1.2383 11.6117 1.14353C11.8405 1.04877 12.0857 1 12.3333 1C12.581 1 12.8262 1.04877 13.0549 1.14353C13.2837 1.2383 13.4916 1.37719 13.6667 1.55228C13.8418 1.72738 13.9807 1.93525 14.0754 2.16402C14.1702 2.3928 14.219 2.63799 14.219 2.88562C14.219 3.13324 14.1702 3.37844 14.0754 3.60721C13.9807 3.83599 13.8418 4.04386 13.6667 4.21895L4.66667 13.2189L1 14.2189L2 10.5523L11 1.55228Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Return to Studio
          </button>
          <button className="px-5 sm:px-10 py-3 sm:py-5 bg-highlight-primary text-text-light font-bold text-lg sm:text-2xl rounded-2xl border-2 border-highlight-primary hover:bg-highlight-primary/90 transition-colors w-full sm:w-auto">
            Publish
          </button>
        </div>
      </main>
    </div>
  );
}
