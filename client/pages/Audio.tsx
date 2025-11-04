import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { MenuDropdown } from "../components/MenuDropdown";
import { TextInputButton } from "../components/TextInputButton";
import { AudioPlayer } from "../components/AudioPlayer";

export default function Audio() {
  const navigate = useNavigate();
  const [transcriptOpen, setTranscriptOpen] = useState(false);
  const [transcriptContent, setTranscriptContent] = useState("[Transcript content would appear here when expanded...]");

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1 px-8 md:px-20 py-12 md:py-20 flex flex-col gap-10">
        <div className="flex flex-col gap-2.5">
          <p className="text-2xl leading-8">
            Congratulations! You've just created a custom audio walk. To listen to it, just click play.
          </p>
          <p className="text-2xl leading-8">
            To customize your audio walk further, you can set the narration style and voice to generate a new transcript. You can also open the transcript and edit the text directly. Once you're satisfied with your transcript, go ahead and click the 'Remix' button.
          </p>
          <p className="text-2xl leading-8">
            You can also create multiple versions of your audio walk by clicking 'Add New Version.'
          </p>
        </div>

        <div className="flex flex-col items-center gap-2.5">
          <div className="flex items-center gap-5">
            <h2 className="text-4xl md:text-5xl font-bold text-center">370 Jay Street</h2>
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <g clipPath="url(#clip0)">
                <path d="M28.7099 19.41C28.7699 18.96 28.7999 18.495 28.7999 18C28.7999 17.52 28.7699 17.04 28.6949 16.59L31.7399 14.22C32.0099 14.01 32.0849 13.605 31.9199 13.305L29.0399 8.32498C28.8599 7.99498 28.4849 7.88998 28.1549 7.99498L24.5699 9.43498C23.8199 8.86498 23.0249 8.38498 22.1399 8.02498L21.5999 4.21498C21.5399 3.85498 21.2399 3.59998 20.8799 3.59998H15.1199C14.7599 3.59998 14.4749 3.85498 14.4149 4.21498L13.8749 8.02498C12.9899 8.38498 12.1799 8.87998 11.4449 9.43498L7.85992 7.99498C7.52992 7.87498 7.15492 7.99498 6.97492 8.32498L4.10992 13.305C3.92992 13.62 3.98992 14.01 4.28992 14.22L7.33492 16.59C7.25992 17.04 7.19992 17.535 7.19992 18C7.19992 18.465 7.22992 18.96 7.30492 19.41L4.25992 21.78C3.98992 21.99 3.91492 22.395 4.07992 22.695L6.95992 27.675C7.13992 28.005 7.51492 28.11 7.84492 28.005L11.4299 26.565C12.1799 27.135 12.9749 27.615 13.8599 27.975L14.3999 31.785C14.4749 32.145 14.7599 32.4 15.1199 32.4H20.8799C21.2399 32.4 21.5399 32.145 21.5849 31.785L22.1249 27.975C23.0099 27.615 23.8199 27.135 24.5549 26.565L28.1399 28.005C28.4699 28.125 28.8449 28.005 29.0249 27.675L31.9049 22.695C32.0849 22.365 32.0099 21.99 31.7249 21.78L28.7099 19.41ZM17.9999 23.4C15.0299 23.4 12.5999 20.97 12.5999 18C12.5999 15.03 15.0299 12.6 17.9999 12.6C20.9699 12.6 23.3999 15.03 23.3999 18C23.3999 20.97 20.9699 23.4 17.9999 23.4Z" fill="#1A0089"/>
              </g>
            </svg>
          </div>
          <p className="text-lg">Created by: Your Name</p>
        </div>

        <div className="w-full max-w-5xl mx-auto p-10 md:p-15 border border-border rounded-3xl shadow-lg flex flex-col gap-10">
          <div className="flex items-center gap-7">
            <div className="w-12 h-12 rounded border-4 border-primary-dark"></div>
            <h3 className="text-4xl md:text-5xl font-bold">Version 1</h3>
          </div>

          <div className="flex flex-col md:flex-row items-end gap-10">
            <div className="flex-1 flex flex-col gap-4">
              <h4 className="text-3xl font-bold">Voice</h4>
              <div className="flex flex-wrap gap-4">
                <MenuDropdown
                  label="Gender"
                  options={['Male', 'Female', 'Non-binary']}
                />
                <MenuDropdown
                  label="Age"
                  options={['Child', 'Teen / Young Adult', 'Adult', 'Older Adult']}
                />
                <MenuDropdown
                  label="Tone"
                  options={['Calm & Low', 'Neutral & Balanced', 'Bright & Energetic']}
                />
                <MenuDropdown
                  label="Accent / Dialect"
                  options={['American (General)', 'American (Southern)', 'American (New York)',  'British (RP)', 'British (Northern)', 'Scottish', 'Welsh', 'Australian', 'Canadian', 'Indian English']}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-end gap-10">
            <div className="flex-1 flex flex-col gap-4">
              <h4 className="text-3xl font-bold">Narration</h4>
              <div className="flex flex-wrap gap-4">
                <MenuDropdown
                  label="Audience"
                  options={['General', 'Children', 'Students', 'Adults', 'Professionals', 'Tourists']}
                />
                <MenuDropdown
                  label="Speaking Style"
                  options={['Conversational', 'Educational / Informative', 'Poetic', 'Reflective', 'Humorous', 'Inquisitive', 'Emotional', 'Documentary']}
                />
                <TextInputButton
                  label="Extra Notes"
                  placeholder="Other..."
                />
              </div>
            </div>
          </div>

          <button className="px-10 py-5 bg-secondary-dark text-text-light font-bold text-2xl rounded-2xl border-2 border-secondary-dark hover:bg-secondary-dark/90 transition-colors flex items-center gap-5 self-start justify-start">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2.54199 5.41406C2.61935 5.40138 2.69814 5.42637 2.75488 5.48047L3.68164 6.36328C3.75543 6.43392 3.77837 6.54289 3.74023 6.6377C3.56929 7.06278 3.47266 7.52114 3.47266 8C3.47266 10.0236 5.13606 11.7007 7.25 11.8242V10.333C7.25013 10.2332 7.30962 10.1429 7.40137 10.1035C7.49336 10.0642 7.60047 10.0833 7.67285 10.1523L10.1172 12.4854C10.1666 12.5325 10.1943 12.5987 10.1943 12.667C10.1942 12.7352 10.1665 12.8006 10.1172 12.8477L7.67285 15.1807C7.60047 15.2498 7.49336 15.2689 7.40137 15.2295C7.30958 15.19 7.25 15.0999 7.25 15V13.4941C4.2046 13.3686 1.75 10.9627 1.75 8C1.75 7.11595 1.974 6.28375 2.36133 5.54492L2.39355 5.49707C2.43139 5.45346 2.48385 5.42364 2.54199 5.41406ZM7.59863 0.770508C7.69042 0.809954 7.75 0.900074 7.75 1V2.50488C10.7954 2.63036 13.25 5.03727 13.25 8C13.25 8.88405 13.026 9.71625 12.6387 10.4551C12.6022 10.5245 12.5354 10.5732 12.458 10.5859C12.3806 10.5986 12.3019 10.5736 12.2451 10.5195L11.3184 9.63672C11.2446 9.56608 11.2216 9.45711 11.2598 9.3623C11.4307 8.93722 11.5273 8.47886 11.5273 8C11.5273 5.97641 9.86397 4.29833 7.75 4.1748V5.66699C7.74987 5.76683 7.69038 5.85711 7.59863 5.89648C7.50664 5.93585 7.39953 5.91674 7.32715 5.84766L4.88281 3.51465C4.83339 3.46747 4.80566 3.40133 4.80566 3.33301C4.80575 3.26481 4.83347 3.19944 4.88281 3.15234L7.32715 0.819336C7.39953 0.750248 7.50664 0.731145 7.59863 0.770508Z" fill="white" stroke="white" strokeWidth="0.5" strokeLinejoin="round"/>
            </svg>
            Update Transcript
          </button>

          <div className="p-10 border-2 border-white rounded-2xl flex flex-col gap-5">
            <div className="flex justify-between items-start">
              <h4 className="text-2xl font-bold">Transcript</h4>
              <button onClick={() => setTranscriptOpen(!transcriptOpen)}>
                <svg 
                  width="36" 
                  height="36" 
                  viewBox="0 0 36 36" 
                  fill="none"
                  style={{ transform: transcriptOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }}
                >
                  <path d="M19.878 26.0992C19.4552 26.5271 19.2438 26.7411 19.0251 26.8716C18.3937 27.2486 17.6063 27.2486 16.9749 26.8716C16.7562 26.7411 16.5448 26.5271 16.122 26.0992L3.83319 13.6611C3.41946 13.2424 3.21259 13.033 3.08586 12.8167C2.72006 12.1923 2.72006 11.419 3.08586 10.7947C3.21259 10.5784 3.41946 10.369 3.83319 9.95021L3.88405 9.89873C4.30645 9.4712 4.51766 9.25743 4.73611 9.12697C5.36704 8.75019 6.15378 8.74976 6.78512 9.12586C7.00371 9.25608 7.21515 9.46961 7.63802 9.89669L16.124 18.4671C16.5465 18.8937 16.7577 19.107 16.9761 19.2372C17.6069 19.6131 18.3931 19.6131 19.0239 19.2372C19.2423 19.107 19.4535 18.8937 19.876 18.4671L28.362 9.89669C28.7849 9.46961 28.9963 9.25608 29.2149 9.12586C29.8462 8.74976 30.633 8.75019 31.2639 9.12697C31.4823 9.25743 31.6935 9.4712 32.1159 9.89873L32.1668 9.95021C32.5805 10.369 32.7874 10.5784 32.9141 10.7947C33.2799 11.419 33.2799 12.1923 32.9141 12.8167C32.7874 13.033 32.5805 13.2424 32.1668 13.6611L19.878 26.0992Z" fill="#151314"/>
                </svg>
              </button>
            </div>
            {transcriptOpen && (
              <div className="p-5 bg-gray-50 rounded-lg">
                <textarea
                  value={transcriptContent}
                  onChange={(e) => setTranscriptContent(e.target.value)}
                  className="w-full min-h-[200px] text-lg leading-relaxed p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary-dark resize-none"
                  placeholder="Enter transcript content..."
                />
              </div>
            )}
          </div>

          <AudioPlayer src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" title="Audio Walk" />
        </div>

        <div className="w-full max-w-5xl mx-auto border-4 border-dashed border-secondary-dark rounded-2xl p-5 flex items-center justify-center gap-7 cursor-pointer hover:bg-secondary-dark/5 transition-colors">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M18 7.5V28.5M7.5 18H28.5" stroke="#F3843C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-2xl font-bold text-secondary-text">Add New Version</span>
        </div>

        <div className="flex justify-between items-center pt-10">
          <button
            onClick={() => navigate("/studio")}
            className="px-10 py-5 bg-white text-primary-dark font-bold text-2xl rounded-2xl border-2 border-primary-dark hover:bg-gray-50 transition-colors flex items-center gap-5"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M11 1.55228C11.1751 1.37719 11.383 1.2383 11.6117 1.14353C11.8405 1.04877 12.0857 1 12.3333 1C12.581 1 12.8262 1.04877 13.0549 1.14353C13.2837 1.2383 13.4916 1.37719 13.6667 1.55228C13.8418 1.72738 13.9807 1.93525 14.0754 2.16402C14.1702 2.3928 14.219 2.63799 14.219 2.88562C14.219 3.13324 14.1702 3.37844 14.0754 3.60721C13.9807 3.83599 13.8418 4.04386 13.6667 4.21895L4.66667 13.2189L1 14.2189L2 10.5523L11 1.55228Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Return to Studio
          </button>
          <button className="px-10 py-5 bg-highlight-primary text-text-light font-bold text-2xl rounded-2xl border-2 border-highlight-primary hover:bg-highlight-primary/90 transition-colors">
            Publish
          </button>
        </div>
      </main>
    </div>
  );
}
