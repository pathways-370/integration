import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";

export default function Audio() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1 px-8 md:px-20 py-12 md:py-20 flex flex-col justify-between gap-10">
        <div className="flex flex-col gap-10">
          <p className="text-2xl leading-8">
            Congratulations! You've just created a custom audio walk.
            <br />
            <br />
            To listen, click play. If you're satisfied with the audio walk, you can move on and set
            your title, data anonymization options, and share it with your community.
          </p>

          <div className="flex flex-col items-center gap-10">
            <div className="text-center">
              <h2 className="text-4xl mb-1">370 Jay Street</h2>
              <p className="text-lg">Created by: Your Name</p>
            </div>

            <div className="w-full max-w-3xl bg-chrome-bg rounded-full px-3.5 py-4 flex items-center gap-3">
              <svg
                className="w-5 h-5 flex-shrink-0 cursor-pointer"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0)">
                  <path d="M7.33325 4.58331V17.4166L17.4166 11L7.33325 4.58331Z" fill="black" />
                </g>
                <defs>
                  <clipPath id="clip0">
                    <rect width="22" height="22" fill="white" />
                  </clipPath>
                </defs>
              </svg>

              <span className="text-sm">0:00 / 1:23</span>

              <div className="flex-1 flex items-center rounded-full overflow-hidden">
                <div className="h-1 flex-1 bg-gray-300"></div>
                <div className="h-1 w-10 bg-chrome-darkgray rounded-full"></div>
              </div>

              <svg
                className="w-5 h-5 flex-shrink-0"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip1)">
                  <path
                    d="M2.75 8.24998V13.75H6.41667L11 18.3333V3.66665L6.41667 8.24998H2.75ZM15.125 11C15.125 9.37748 14.19 7.98415 12.8333 7.30582V14.685C14.19 14.0158 15.125 12.6225 15.125 11ZM12.8333 2.96082V4.84915C15.4825 5.63748 17.4167 8.09415 17.4167 11C17.4167 13.9058 15.4825 16.3625 12.8333 17.1508V19.0392C16.5092 18.205 19.25 14.9233 19.25 11C19.25 7.07665 16.5092 3.79498 12.8333 2.96082Z"
                    fill="black"
                  />
                </g>
                <defs>
                  <clipPath id="clip1">
                    <rect width="22" height="22" fill="white" />
                  </clipPath>
                </defs>
              </svg>

              <svg
                className="w-5 h-5 flex-shrink-0"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip2)">
                  <path
                    d="M10.9998 7.33335C12.0082 7.33335 12.8332 6.50835 12.8332 5.50002C12.8332 4.49169 12.0082 3.66669 10.9998 3.66669C9.9915 3.66669 9.1665 4.49169 9.1665 5.50002C9.1665 6.50835 9.9915 7.33335 10.9998 7.33335ZM10.9998 9.16669C9.9915 9.16669 9.1665 9.99169 9.1665 11C9.1665 12.0084 9.9915 12.8334 10.9998 12.8334C12.0082 12.8334 12.8332 12.0084 12.8332 11C12.8332 9.99169 12.0082 9.16669 10.9998 9.16669ZM10.9998 14.6667C9.9915 14.6667 9.1665 15.4917 9.1665 16.5C9.1665 17.5084 9.9915 18.3334 10.9998 18.3334C12.0082 18.3334 12.8332 17.5084 12.8332 16.5C12.8332 15.4917 12.0082 14.6667 10.9998 14.6667Z"
                    fill="black"
                  />
                </g>
                <defs>
                  <clipPath id="clip2">
                    <rect width="22" height="22" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={() => navigate("/studio")}
            className="px-10 py-5 bg-white text-primary-dark font-bold text-2xl rounded-2xl border-2 border-primary-dark hover:bg-gray-50 transition-colors flex items-center gap-5"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <g clipPath="url(#clip0)">
                <path
                  d="M11 1.55228C11.1751 1.37719 11.383 1.2383 11.6117 1.14353C11.8405 1.04877 12.0857 1 12.3333 1C12.581 1 12.8262 1.04877 13.0549 1.14353C13.2837 1.2383 13.4916 1.37719 13.6667 1.55228C13.8418 1.72738 13.9807 1.93525 14.0754 2.16402C14.1702 2.3928 14.219 2.63799 14.219 2.88562C14.219 3.13324 14.1702 3.37844 14.0754 3.60721C13.9807 3.83599 13.8418 4.04386 13.6667 4.21895L4.66667 13.2189L1 14.2189L2 10.5523L11 1.55228Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
              <defs>
                <clipPath id="clip0">
                  <rect width="16" height="16" fill="white" />
                </clipPath>
              </defs>
            </svg>
            Return to Studio
          </button>
          <button className="px-10 py-5 bg-secondary-dark text-text-light font-bold text-2xl rounded-2xl border-2 border-secondary-dark hover:bg-secondary-dark/90 transition-colors">
            Publish
          </button>
        </div>
      </main>
    </div>
  );
}
