import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface LocationData {
  id: string;
  title: string;
  locationSpecificContents: string[];
  contentBlocks: string[];
  instructions: string;
}

interface VersionData {
  [key: number]: {
    transcript: string;
    voiceSettings: {
      gender?: string;
      age?: string;
      tone?: string;
      accent?: string;
    };
    narrationSettings: {
      audience?: string;
      speakingStyle?: string;
      extraNotes?: string;
    };
  };
}

interface ArchiveFile {
  id: string;
  name: string;
  selected: boolean;
  status: "empty" | "pass" | "fail";
}

interface CategoryTag {
  id: string;
  name: string;
  isSelected: boolean;
}

interface AppContextType {
  // Welcome state
  welcomeData: {
    location: string;
    walkLength: string;
    themes: string[];
    customTheme: string;
    description: string;
  };
  setWelcomeData: (data: any) => void;

  // Studio state
  locations: LocationData[];
  setLocations: (locations: LocationData[]) => void;
  expandedLocationIds: Set<string>;
  setExpandedLocationIds: (ids: Set<string>) => void;
  draggedContent: {
    type: "location" | "content";
    content: string;
    sourceLocationId?: string;
  } | null;
  setDraggedContent: (
    content: {
      type: "location" | "content";
      content: string;
      sourceLocationId?: string;
    } | null,
  ) => void;
  usedBlocksSet: Set<string>;
  setUsedBlocksSet: (blocks: Set<string>) => void;
  newLocationName: string;
  setNewLocationName: (name: string) => void;
  dropSucceeded: boolean;
  setDropSucceeded: (succeeded: boolean) => void;

  // Audio state
  versions: number[];
  setVersions: (versions: number[]) => void;
  versionData: VersionData;
  setVersionData: (data: VersionData) => void;

  // Archive/Categorize state
  archiveFiles: ArchiveFile[];
  setArchiveFiles: (files: ArchiveFile[]) => void;
  categoryTags: CategoryTag[];
  setCategoryTags: (tags: CategoryTag[]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = "audio-walk-app-state";
const DEFAULT_LOCATIONS: LocationData[] = [
  {
    id: "1",
    title: "Subway Tracks",
    locationSpecificContents: [],
    contentBlocks: [],
    instructions: "",
  },
  {
    id: "2",
    title: "The Money Room",
    locationSpecificContents: [],
    contentBlocks: [],
    instructions: "",
  },
  {
    id: "3",
    title: "The Secret Lost and Found",
    locationSpecificContents: [],
    contentBlocks: [],
    instructions: "",
  },
  {
    id: "4",
    title: "The Communication Room",
    locationSpecificContents: [],
    contentBlocks: [],
    instructions: "",
  },
];

const DEFAULT_STATE = {
  welcomeData: {
    location: "",
    walkLength: "",
    themes: [],
    customTheme: "",
    description: "",
  },
  locations: DEFAULT_LOCATIONS,
  expandedLocationIds: new Set<string>(),
  draggedContent: null,
  usedBlocksSet: new Set<string>(),
  newLocationName: "",
  dropSucceeded: false,
  versions: [1],
  versionData: {},
  archiveFiles: [],
  categoryTags: [],
};

export function AppContextProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(DEFAULT_STATE);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setState({
          welcomeData: parsed.welcomeData || DEFAULT_STATE.welcomeData,
          locations: parsed.locations || DEFAULT_LOCATIONS,
          expandedLocationIds: new Set(parsed.expandedLocationIds || []),
          draggedContent: parsed.draggedContent || null,
          usedBlocksSet: new Set(parsed.usedBlocksSet || []),
          newLocationName: parsed.newLocationName || "",
          dropSucceeded: parsed.dropSucceeded || false,
          versions: parsed.versions || [1],
          versionData: parsed.versionData || {},
          archiveFiles: parsed.archiveFiles || [],
          categoryTags: parsed.categoryTags || [],
        });
      } catch (error) {
        console.error("Failed to load state from localStorage:", error);
      }
    }
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    const toSave = {
      welcomeData: state.welcomeData,
      locations: state.locations,
      expandedLocationIds: Array.from(state.expandedLocationIds),
      draggedContent: state.draggedContent,
      usedBlocksSet: Array.from(state.usedBlocksSet),
      newLocationName: state.newLocationName,
      dropSucceeded: state.dropSucceeded,
      versions: state.versions,
      versionData: state.versionData,
      archiveFiles: state.archiveFiles,
      categoryTags: state.categoryTags,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  }, [state]);

  const value: AppContextType = {
    welcomeData: state.welcomeData,
    setWelcomeData: (data) =>
      setState((prev) => ({
        ...prev,
        welcomeData: { ...prev.welcomeData, ...data },
      })),
    locations: state.locations,
    setLocations: (locations) => setState((prev) => ({ ...prev, locations })),
    expandedLocationIds: state.expandedLocationIds,
    setExpandedLocationIds: (ids) =>
      setState((prev) => ({ ...prev, expandedLocationIds: ids })),
    draggedContent: state.draggedContent,
    setDraggedContent: (content) =>
      setState((prev) => ({ ...prev, draggedContent: content })),
    usedBlocksSet: state.usedBlocksSet,
    setUsedBlocksSet: (blocks) =>
      setState((prev) => ({ ...prev, usedBlocksSet: blocks })),
    newLocationName: state.newLocationName,
    setNewLocationName: (name) =>
      setState((prev) => ({ ...prev, newLocationName: name })),
    dropSucceeded: state.dropSucceeded,
    setDropSucceeded: (succeeded) =>
      setState((prev) => ({ ...prev, dropSucceeded: succeeded })),
    versions: state.versions,
    setVersions: (versions) => setState((prev) => ({ ...prev, versions })),
    versionData: state.versionData,
    setVersionData: (data) =>
      setState((prev) => ({ ...prev, versionData: data })),
    archiveFiles: state.archiveFiles,
    setArchiveFiles: (files) =>
      setState((prev) => ({ ...prev, archiveFiles: files })),
    categoryTags: state.categoryTags,
    setCategoryTags: (tags) =>
      setState((prev) => ({ ...prev, categoryTags: tags })),
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppContextProvider");
  }
  return context;
}

export function useResetAppState() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error(
      "useResetAppState must be used within an AppContextProvider",
    );
  }

  return () => {
    // Reset all state to defaults
    context.setWelcomeData(DEFAULT_STATE.welcomeData);
    context.setLocations(DEFAULT_LOCATIONS);
    context.setExpandedLocationIds(new Set());
    context.setDraggedContent(null);
    context.setUsedBlocksSet(new Set());
    context.setNewLocationName("");
    context.setDropSucceeded(false);
    context.setVersions([1]);
    context.setVersionData({});
    context.setArchiveFiles([]);
    context.setCategoryTags([]);

    // Clear localStorage
    localStorage.removeItem(STORAGE_KEY);
  };
}
