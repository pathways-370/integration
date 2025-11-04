import { useState, useRef, useEffect } from "react";

interface MenuDropdownProps {
  label: string;
  options: string[];
  onSelect?: (option: string) => void;
  defaultValue?: string;
}

export function MenuDropdown({
  label,
  options,
  onSelect,
  defaultValue,
}: MenuDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(defaultValue || "");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option: string) => {
    setSelectedOption(option);
    setIsOpen(false);
    onSelect?.(option);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`px-5 sm:px-7 py-1.5 sm:py-2.5 font-bold text-lg sm:text-2xl rounded-xl transition-colors shadow-md ${
          isOpen
            ? "bg-secondary-dark text-white"
            : "bg-secondary-light text-secondary-text"
        }`}
      >
        {selectedOption || label}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 min-w-[200px] max-w-[280px] bg-white rounded-lg shadow-md py-2 z-10">
          {options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSelect(option)}
              className={`w-full min-h-[56px] px-3 py-2 text-left text-base hover:bg-secondary-light transition-colors ${
                selectedOption === option
                  ? "bg-secondary-light text-text-dark"
                  : "text-text-dark"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
