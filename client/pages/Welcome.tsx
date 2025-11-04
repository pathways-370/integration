import { useNavigate } from "react-router-dom";
import { useAppContext, useResetAppState } from "../context/AppContext";

export default function Welcome() {
  const navigate = useNavigate();
  const { welcomeData, setWelcomeData } = useAppContext();
  const resetAppState = useResetAppState();

  const location = welcomeData.location;
  const setLocation = (value: string) => setWelcomeData({ location: value });
  const walkLength = welcomeData.walkLength;
  const setWalkLength = (value: string) =>
    setWelcomeData({ walkLength: value });
  const themes = welcomeData.themes;
  const setThemes = (value: string[]) => setWelcomeData({ themes: value });
  const customTheme = welcomeData.customTheme;
  const setCustomTheme = (value: string) =>
    setWelcomeData({ customTheme: value });
  const description = welcomeData.description;
  const setDescription = (value: string) =>
    setWelcomeData({ description: value });

  const availableThemes = [
    "History",
    "Architecture",
    "Food",
    "Nature",
    "Memory / Personal Story",
    "Community Voices",
  ];

  const toggleTheme = (theme: string) => {
    if (themes.includes(theme)) {
      setThemes(themes.filter((t) => t !== theme));
    } else if (themes.length < 3) {
      setThemes([...themes, theme]);
    }
  };

  const handleNext = () => {
    navigate("/archive");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="bg-primary-dark px-8 md:px-20 py-8 flex flex-col justify-center gap-2.5">
        <h1 className="text-2xl md:text-4xl font-bold leading-8">
          <span className="text-highlight-text">Welcome to Pathways370</span>
          <br />
          <span className="text-text-light text-xl md:text-2xl font-bold">
            Your AI-powered audio walk creator
          </span>
        </h1>
      </header>

      <main className="flex-1 px-8 md:px-20 py-12 md:py-20 flex flex-col gap-10">
        <p className="text-2xl leading-8 sm:text-2xl">
          Pathways370 helps you transform places and stories into immersive,
          shareable audio walks. Whether you're exploring local history, hidden
          architecture, or neighborhood culture, this tool helps you bring
          spaces to life through sound and story.
        </p>

        <div className="flex flex-col gap-2.5">
          <label className="text-2xl leading-8 sm:text-3xl sm:font-bold">
            Location
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Other..."
            className="px-4 py-3 border border-border rounded-md text-lg italic placeholder:text-white focus:outline-none focus:ring-2 focus:ring-primary-dark"
          />
        </div>

        <div className="flex flex-col gap-2.5">
          <label className="text-2xl leading-8 sm:text-3xl sm:font-bold">
            Walk Length
          </label>
          <input
            type="text"
            value={walkLength}
            onChange={(e) => setWalkLength(e.target.value)}
            placeholder="How many minutes long would you like your walk to be?"
            className="px-4 py-3 border border-border rounded-md text-lg italic placeholder:text-white focus:outline-none focus:ring-2 focus:ring-primary-dark"
          />
        </div>

        <div className="flex flex-col gap-2.5">
          <h2 className="text-4xl sm:text-3xl sm:font-bold sm:leading-8">
            Select Your Themes
          </h2>
          <p className="text-lg">
            Choose the main themes for your audio walk (select up to 3):
          </p>

          <p className="text-2xl italic mt-2.5 sm:text-2xl">
            "I want to create an audio walk themed around..."
          </p>

          <div className="flex flex-wrap gap-8 mt-4">
            {availableThemes.map((theme) => (
              <label
                key={theme}
                className="flex items-center gap-5 cursor-pointer h-10"
              >
                <input
                  type="checkbox"
                  checked={themes.includes(theme)}
                  onChange={() => toggleTheme(theme)}
                  className="w-6 h-6 rounded border border-text-dark accent-text-dark cursor-pointer"
                  disabled={!themes.includes(theme) && themes.length >= 3}
                />
                <span className="text-2xl leading-8">{theme}</span>
              </label>
            ))}
            <label className="flex items-center gap-5 h-10">
              <input
                type="checkbox"
                className="w-6 h-6 rounded border border-text-dark accent-text-dark"
              />
              <input
                type="text"
                value={customTheme}
                onChange={(e) => setCustomTheme(e.target.value)}
                placeholder="Other..."
                className="w-60 px-4 py-3 border border-border rounded-md text-base italic placeholder:text-white focus:outline-none focus:ring-2 focus:ring-primary-dark"
              />
            </label>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-4">
          <h2 className="text-4xl sm:text-3xl sm:font-bold sm:leading-8">
            Add a Short Description
          </h2>
          <div className="relative">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Type something here..."
              className="w-full min-h-[80px] px-4 py-3 border border-border rounded-md text-base italic placeholder:text-white resize-none focus:outline-none focus:ring-2 focus:ring-primary-dark"
              rows={3}
            />
            <svg
              className="absolute bottom-2 right-2 w-2 h-2 text-border pointer-events-none"
              viewBox="0 0 8 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.523 0.353577L0.353516 6.52306M6.98064 3.89595L3.8959 6.98069"
                stroke="currentColor"
              />
            </svg>
          </div>
        </div>

        <div className="flex flex-row flex-wrap w-full gap-5 justify-center items-center sm:justify-between">
          <button
            onClick={resetAppState}
            className="px-10 py-5 bg-secondary-dark text-text-light font-bold text-2xl rounded-2xl border-2 border-secondary-dark hover:bg-secondary-dark/90 transition-colors w-full sm:w-auto order-2 sm:order-1"
          >
            Reset Project
          </button>
          <button
            onClick={handleNext}
            className="px-10 py-5 bg-primary-dark text-text-light font-bold text-2xl rounded-2xl border-2 border-primary-dark hover:bg-primary-dark/90 transition-colors w-full sm:w-auto order-1 sm:order-2"
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
}
