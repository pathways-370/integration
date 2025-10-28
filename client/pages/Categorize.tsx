import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";

export default function Categorize() {
  const navigate = useNavigate();
  const [selectedTags, setSelectedTags] = useState(["Subway", "Money", "Lost and Found", "Communication"]);

  const allTags = ["Subway", "History", "Money", "Lost and Found", "Communication", "Modern"];

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="px-8 md:px-20 py-12 md:py-20 flex flex-col gap-10">
        <p className="text-2xl">
          Let AI suggest some categories for your data, or suggest your own. Then, you can assign
          them to each document. If the information needs to be tied to a specific location, check
          the box.
        </p>

        <div className="flex flex-col gap-2.5">
          <h2 className="text-4xl font-bold">Categories</h2>
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              const isAISuggested = tag === "Subway" || tag === "History";
              
              return (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-2 py-2 rounded-md text-base flex items-center gap-2 ${
                    isSelected
                      ? "bg-primary-dark text-text-light shadow"
                      : "bg-gray-100 text-text-dark"
                  }`}
                >
                  {isSelected && (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M12 4L4 12M4 4L12 12"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                  {isAISuggested && !isSelected && (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M5 7C4.25259 7.7474 2.94474 8.32269 2.02858 8.66044C1.74301 8.76572 1.74301 9.23428 2.02858 9.33955C2.94474 9.6773 4.25259 10.2526 5 11C5.7474 11.7474 6.32269 13.0553 6.66044 13.9714C6.76572 14.257 7.23428 14.257 7.33955 13.9714C7.6773 13.0553 8.25259 11.7474 9 11C9.7474 10.2526 11.0553 9.6773 11.9714 9.33955C12.257 9.23428 12.257 8.76572 11.9714 8.66044C11.0553 8.32269 9.7474 7.7474 9 7C8.25259 6.25259 7.6773 4.94474 7.33955 4.02858C7.23428 3.74301 6.76572 3.74301 6.66044 4.02858C6.32269 4.94474 5.7474 6.25259 5 7Z"
                        fill="currentColor"
                      />
                    </svg>
                  )}
                  {isAISuggested && isSelected ? "✦ " : ""}
                  {tag}
                </button>
              );
            })}
            <button className="px-2 py-2 rounded-md text-base bg-white border border-primary-dark text-primary-dark">
              Add new tag...
            </button>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={() => navigate("/studio")}
            className="px-10 py-5 bg-primary-dark text-text-light font-bold text-2xl rounded-2xl border-2 border-primary-dark hover:bg-primary-dark/90 transition-colors"
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
}
