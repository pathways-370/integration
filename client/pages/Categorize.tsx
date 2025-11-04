import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { useAppContext } from "../context/AppContext";

interface UploadedFile {
  id: string;
  name: string;
  selected: boolean;
  locationSpecific?: boolean;
}

export default function Categorize() {
  const navigate = useNavigate();
  const { archiveFiles, categoryTags, setCategoryTags } = useAppContext();
  const uploadedFiles: UploadedFile[] = (archiveFiles || []).map((file) => ({
    id: file.id,
    name: file.name,
    selected: file.selected,
  }));

  const [fileStates, setFileStates] = useState<
    Record<string, { locationSpecific: boolean; selectedTags: string[] }>
  >(
    uploadedFiles.reduce(
      (acc, file) => {
        acc[file.id] = { locationSpecific: false, selectedTags: [] };
        return acc;
      },
      {} as Record<
        string,
        { locationSpecific: boolean; selectedTags: string[] }
      >,
    ),
  );

  const selectedTags = categoryTags
    .filter((tag) => tag.isSelected)
    .map((tag) => tag.name);
  const setSelectedTags = (tags: string[]) => {
    const updated = categoryTags.map((tag) => ({
      ...tag,
      isSelected: tags.includes(tag.name),
    }));
    setCategoryTags(updated);
  };

  // Backend will provide the list of available tags
  const allTags = categoryTags.map((tag) => tag.name);
  const setAllTags = (tags: string[]) => {
    const existing = new Set(categoryTags.map((t) => t.name));
    const newTags = tags.filter((t) => !existing.has(t));
    const updated = [
      ...categoryTags,
      ...newTags.map((name) => ({
        id: `tag-${Date.now()}-${Math.random()}`,
        name,
        isSelected: false,
      })),
    ];
    setCategoryTags(updated);
  };

  const [newTagInput, setNewTagInput] = useState("");

  // Backend will provide AI-suggested tags
  const [aiSuggestedTags, setAiSuggestedTags] = useState<string[]>([]);

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleNewTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && newTagInput.trim()) {
      const trimmedTag = newTagInput.trim();
      if (!allTags.includes(trimmedTag)) {
        const newTag = {
          id: `tag-${Date.now()}`,
          name: trimmedTag,
          isSelected: true,
        };
        setCategoryTags([...categoryTags, newTag]);
      } else {
        // If tag exists, select it
        const updated = categoryTags.map((tag) => ({
          ...tag,
          isSelected: tag.name === trimmedTag ? true : tag.isSelected,
        }));
        setCategoryTags(updated);
      }
      setNewTagInput("");
    }
  };

  const toggleLocationSpecific = (fileId: string) => {
    setFileStates((prev) => ({
      ...prev,
      [fileId]: {
        ...prev[fileId],
        locationSpecific: !prev[fileId]?.locationSpecific,
      },
    }));
  };

  const toggleFileTag = (fileId: string, tag: string) => {
    setFileStates((prev) => {
      const currentTags = prev[fileId]?.selectedTags || [];
      const updatedTags = currentTags.includes(tag)
        ? currentTags.filter((t) => t !== tag)
        : [...currentTags, tag];
      return {
        ...prev,
        [fileId]: {
          ...prev[fileId],
          selectedTags: updatedTags,
        },
      };
    });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="px-8 md:px-20 py-12 md:py-20 flex flex-col gap-10">
        <p className="text-2xl">
          Let AI suggest some categories for your data, or suggest your own.
          Then, you can assign them to each document. If the information needs
          to be tied to a specific location, check the box.
        </p>

        <div className="flex flex-col gap-2.5">
          <h2 className="text-4xl font-bold">Categories</h2>
          <div className="flex flex-wrap gap-2">
            {allTags.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              const isAISuggested = aiSuggestedTags.includes(tag);

              return (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-2 py-2 rounded-md text-base flex items-center gap-2 shadow-sm ${
                    isSelected
                      ? "bg-primary-dark text-text-light"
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
                  {isSelected && isAISuggested && (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M5.00005 7.00003C4.25265 7.74743 2.94479 8.32272 2.02863 8.66047C1.74306 8.76575 1.74306 9.23431 2.02863 9.33958C2.94479 9.67733 4.25265 10.2526 5.00005 11C5.74745 11.7474 6.32274 13.0553 6.66049 13.9714C6.76577 14.257 7.23433 14.257 7.33961 13.9714C7.67735 13.0553 8.25264 11.7474 9.00005 11C9.74745 10.2526 11.0553 9.67733 11.9715 9.33958C12.257 9.23431 12.257 8.76575 11.9715 8.66047C11.0553 8.32272 9.74745 7.74743 9.00005 7.00003C8.25265 6.25262 7.67735 4.94477 7.33961 4.02861C7.23433 3.74304 6.76577 3.74304 6.66049 4.02861C6.32274 4.94477 5.74745 6.25262 5.00005 7.00003Z"
                        fill="currentColor"
                      />
                      <path
                        d="M12.1786 3.17854C11.9688 3.38826 11.6094 3.55198 11.3424 3.65306C11.2475 3.68899 11.2475 3.8466 11.3424 3.88253C11.6094 3.98361 11.9688 4.14733 12.1786 4.35705C12.3883 4.56677 12.552 4.92626 12.6531 5.19319C12.689 5.28807 12.8466 5.28807 12.8826 5.19319C12.9836 4.92626 13.1474 4.56677 13.3571 4.35705C13.5668 4.14733 13.9263 3.98361 14.1932 3.88253C14.2881 3.8466 14.2881 3.68899 14.1932 3.65306C13.9263 3.55198 13.5668 3.38826 13.3571 3.17854C13.1474 2.96882 12.9836 2.60933 12.8826 2.3424C12.8466 2.24752 12.689 2.24752 12.6531 2.3424C12.552 2.60933 12.3883 2.96882 12.1786 3.17854Z"
                        fill="currentColor"
                      />
                    </svg>
                  )}
                  <span>{tag}</span>
                </button>
              );
            })}
            <input
              type="text"
              value={newTagInput}
              onChange={(e) => setNewTagInput(e.target.value)}
              onKeyDown={handleNewTagKeyDown}
              placeholder="Add new tag..."
              className="px-2 py-2 rounded-md text-base bg-white border border-primary-dark text-primary-dark placeholder:text-primary-dark/60 focus:outline-none focus:ring-2 focus:ring-primary-dark"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {uploadedFiles.map((file) => (
            <div
              key={file.id}
              className="flex items-start gap-5 p-10 border border-border rounded-2xl"
            >
              <div className="w-3/4 flex flex-col gap-2.5">
                <h3 className="text-xl font-bold">{file.name}</h3>
                <p className="text-xl">
                  Summary created by AI. Currently a string variable in Figma.
                </p>
              </div>

              <div className="w-1/4 flex flex-col gap-2.5">
                <h4 className="text-xl font-bold">Category</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedTags.map((tag) => {
                    const isAISuggested = aiSuggestedTags.includes(tag);
                    const isSelected =
                      fileStates[file.id]?.selectedTags?.includes(tag);
                    return (
                      <button
                        key={tag}
                        onClick={() => toggleFileTag(file.id, tag)}
                        className={`px-2 py-2 rounded-md text-base flex items-center gap-1 ${
                          isSelected
                            ? "bg-primary-dark text-text-light"
                            : "bg-gray-100 text-text-dark"
                        }`}
                      >
                        {isAISuggested && (
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <path
                              d="M4.99999 7.00003C4.25258 7.74743 2.94473 8.32272 2.02857 8.66047C1.743 8.76575 1.743 9.23431 2.02857 9.33958C2.94473 9.67733 4.25258 10.2526 4.99999 11C5.74739 11.7474 6.32268 13.0553 6.66043 13.9714C6.76571 14.257 7.23427 14.257 7.33954 13.9714C7.67729 13.0553 8.25258 11.7474 8.99999 11C9.74739 10.2526 11.0552 9.67733 11.9714 9.33958C12.257 9.23431 12.257 8.76575 11.9714 8.66047C11.0552 8.32272 9.74739 7.74743 8.99999 7.00003C8.25258 6.25262 7.67729 4.94477 7.33954 4.02861C7.23427 3.74304 6.76571 3.74304 6.66043 4.02861C6.32268 4.94477 5.74739 6.25262 4.99999 7.00003Z"
                              fill="currentColor"
                            />
                            <path
                              d="M12.1785 3.17854C11.9688 3.38826 11.6093 3.55198 11.3424 3.65306C11.2475 3.68899 11.2475 3.8466 11.3424 3.88253C11.6093 3.98361 11.9688 4.14733 12.1785 4.35705C12.3882 4.56677 12.5519 4.92626 12.653 5.19319C12.6889 5.28807 12.8466 5.28807 12.8825 5.19319C12.9836 4.92626 13.1473 4.56677 13.357 4.35705C13.5667 4.14733 13.9262 3.98361 14.1932 3.88253C14.288 3.8466 14.288 3.68899 14.1932 3.65306C13.9262 3.55198 13.5667 3.38826 13.357 3.17854C13.1473 2.96882 12.9836 2.60933 12.8825 2.3424C12.8466 2.24752 12.6889 2.24752 12.653 2.3424C12.5519 2.60933 12.3882 2.96882 12.1785 3.17854Z"
                              fill="currentColor"
                            />
                          </svg>
                        )}
                        <span>{tag}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col items-start gap-2.5 rounded-2xl min-w-[200px] justify-start">
                <h4 className="text-xl font-bold w-full">Location Specific</h4>
                <button
                  onClick={() => toggleLocationSpecific(file.id)}
                  className="w-6 h-6 rounded-sm border border-text-dark flex items-center justify-center"
                  style={{
                    backgroundColor: fileStates[file.id]?.locationSpecific
                      ? "#151314"
                      : "white",
                  }}
                >
                  {fileStates[file.id]?.locationSpecific && (
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                      <path
                        d="M1 5L5 9L13 1"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          ))}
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
