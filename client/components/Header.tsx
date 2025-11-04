import { Link, useLocation } from "react-router-dom";

export function Header() {
  const location = useLocation();

  const navItems = [
    { path: "/welcome", label: "Start" },
    { path: "/archive", label: "Archive" },
    { path: "/categorize", label: "Categorize" },
    { path: "/studio", label: "Studio" },
    { path: "/audio", label: "Audio" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-primary-dark px-10 sm:px-20 py-4 sm:py-8 flex flex-col justify-center gap-2.5">
      <h1 className="text-highlight-text text-4xl font-bold">
        Audio Walk Creator
      </h1>
      <nav className="flex items-start gap-4 flex-wrap">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`px-1 sm:px-2 py-1 sm:py-2 rounded-md font-bold text-sm sm:text-base ${
              isActive(item.path)
                ? "bg-white text-primary-dark"
                : "text-white hover:bg-white/10"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
