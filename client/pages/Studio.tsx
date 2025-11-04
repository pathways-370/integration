import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { LocationBlock } from "../components/LocationBlock";
import { useAppContext } from "../context/AppContext";

export default function Studio() {
  const navigate = useNavigate();
  const {
    locations,
    setLocations,
    expandedLocationIds,
    setExpandedLocationIds,
    draggedContent,
    setDraggedContent,
    usedBlocksSet,
    setUsedBlocksSet,
    newLocationName,
    setNewLocationName,
    dropSucceeded,
    setDropSucceeded,
  } = useAppContext();

  const locationSpecificContent = [
    "Beneath the building, the hum of the city pulses, a reminder that everything above is connected to what moves below. The tracks tell stories of workers, travelers, and the invisible rhythms of urban life.",
    "Once, this space held the heartbeat of the city's transit economy. Millions in coins counted and sorted daily. The air buzzed with mechanical whirring and the scent of metal and oil.",
    "Deep in the corridors, forgotten things told their own stories; umbrellas, books, rings, and half-written letters. Each item waiting to be claimed, a snapshot of a moment lost in the city's flow.",
    "Hidden behind reinforced doors, this room once connected all of New York's subway signals and communications. Wires and voices intertwined. Operators sending invisible messages through the city's veins.",
  ];

  const generatedContent = [
    "one of the earliest sections of Brooklyn's subway network, built to link boroughs and workers in the 1930s.",
    "For nearly half a century, this room was where every subway coin in New York ended its journey.",
    "Hidden within the building's lower corridors, the Lost Property Office quietly held fragments of millions of New Yorkers' days.",
    "The tunnels were carved by hand and machine, layered with decades of dust and echoes from passing trains.",
    "Thousands of tokens clinked through counting machines each day, guarded behind reinforced walls.",
    "Look to your left, in the corner you can image a bird cage that once held a peacock left on the subway train one summer afternoon. Who came back to claim it?",
    "These tracks carried not just commuters, but the pulse of a city learning to move as one.",
    "The space once buzzed with the rhythms of precision — human and mechanical keeping the city's transit economy alive.",
    "During World War II, the subway system became a vital lifeline—moving workers, supplies, and messages that kept the city functioning day and night.",
  ];

  const handleDragStart = (
    content: string,
    type: "location" | "content",
    sourceLocationId?: string,
  ) => {
    setDraggedContent({ type, content, sourceLocationId });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (locationId: string) => {
    if (!draggedContent) return;

    setLocations(
      locations.map((loc) => {
        let modifiedLoc = loc;

        // Remove from source location if it came from another location
        if (
          draggedContent.sourceLocationId &&
          loc.id === draggedContent.sourceLocationId
        ) {
          if (draggedContent.type === "location") {
            modifiedLoc = {
              ...modifiedLoc,
              locationSpecificContents:
                modifiedLoc.locationSpecificContents.filter(
                  (b) => b !== draggedContent.content,
                ),
            };
          } else {
            modifiedLoc = {
              ...modifiedLoc,
              contentBlocks: modifiedLoc.contentBlocks.filter(
                (b) => b !== draggedContent.content,
              ),
            };
          }
        }

        // Add to target location
        if (loc.id === locationId) {
          if (draggedContent.type === "location") {
            modifiedLoc = {
              ...modifiedLoc,
              locationSpecificContents: [
                ...modifiedLoc.locationSpecificContents,
                draggedContent.content,
              ],
            };
          } else {
            modifiedLoc = {
              ...modifiedLoc,
              contentBlocks: [
                ...modifiedLoc.contentBlocks,
                draggedContent.content,
              ],
            };
          }
        }

        return modifiedLoc;
      }),
    );

    // Mark block as used so it doesn't appear in the bank anymore
    const newUsedBlocks = new Set(usedBlocksSet);
    newUsedBlocks.add(draggedContent.content);
    setUsedBlocksSet(newUsedBlocks);

    setDraggedContent(null);
    setDropSucceeded(true);
    // Add to expanded locations
    const newExpandedIds = new Set(expandedLocationIds);
    newExpandedIds.add(locationId);
    setExpandedLocationIds(newExpandedIds);
  };

  const handleDragEnd = (
    sourceLocationId: string | undefined,
    content: string,
    type: "location" | "content",
  ) => {
    // If drop didn't succeed, restore the block to its source location
    if (!dropSucceeded && sourceLocationId) {
      setLocations(
        locations.map((loc) => {
          if (loc.id === sourceLocationId) {
            if (type === "location") {
              // Restore to original position if not already there
              if (!loc.locationSpecificContents.includes(content)) {
                return {
                  ...loc,
                  locationSpecificContents: [
                    ...loc.locationSpecificContents,
                    content,
                  ],
                };
              }
            } else {
              // Restore to original position if not already there
              if (!loc.contentBlocks.includes(content)) {
                return {
                  ...loc,
                  contentBlocks: [...loc.contentBlocks, content],
                };
              }
            }
          }
          return loc;
        }),
      );
    }
    setDropSucceeded(false);
    setDraggedContent(null);
  };

  const handleInstructionsChange = (locationId: string, value: string) => {
    setLocations(
      locations.map((loc) =>
        loc.id === locationId ? { ...loc, instructions: value } : loc,
      ),
    );
  };

  const handleAddLocation = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && newLocationName.trim()) {
      const newLocation: LocationData = {
        id: `location-${Date.now()}`,
        title: newLocationName.trim(),
        locationSpecificContents: [],
        contentBlocks: [],
        instructions: "",
      };
      setLocations([...locations, newLocation]);
      setNewLocationName("");
    }
  };

  const handleDeleteLocation = (locationId: string) => {
    const locationToDelete = locations.find((loc) => loc.id === locationId);
    if (!locationToDelete) return;

    // Return blocks to the bank
    const newUsedBlocks = new Set(usedBlocksSet);

    // Remove location-specific content from used set
    locationToDelete.locationSpecificContents.forEach((block) => {
      newUsedBlocks.delete(block);
    });

    // Remove all content blocks from used set
    locationToDelete.contentBlocks.forEach((block) => {
      newUsedBlocks.delete(block);
    });

    setUsedBlocksSet(newUsedBlocks);

    // Remove location from locations array
    setLocations(locations.filter((loc) => loc.id !== locationId));

    // Remove from expanded locations if it was open
    const newExpandedIds = new Set(expandedLocationIds);
    newExpandedIds.delete(locationId);
    setExpandedLocationIds(newExpandedIds);
  };

  const handleRemoveBlock = (
    locationId: string,
    content: string,
    type: "location" | "content",
  ) => {
    // Remove block from location
    setLocations(
      locations.map((loc) => {
        if (loc.id === locationId) {
          if (type === "location") {
            return {
              ...loc,
              locationSpecificContents: loc.locationSpecificContents.filter(
                (b) => b !== content,
              ),
            };
          } else {
            return {
              ...loc,
              contentBlocks: loc.contentBlocks.filter((b) => b !== content),
            };
          }
        }
        return loc;
      }),
    );

    // Remove from used blocks set so it reappears in the bank
    const newUsedBlocks = new Set(usedBlocksSet);
    newUsedBlocks.delete(content);
    setUsedBlocksSet(newUsedBlocks);
  };

  const toggleLocation = (locationId: string) => {
    const location = locations.find((loc) => loc.id === locationId);
    if (
      location &&
      (location.locationSpecificContents.length > 0 ||
        location.contentBlocks.length > 0)
    ) {
      const newExpandedIds = new Set(expandedLocationIds);
      if (newExpandedIds.has(locationId)) {
        newExpandedIds.delete(locationId);
      } else {
        newExpandedIds.add(locationId);
      }
      setExpandedLocationIds(newExpandedIds);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="px-4 sm:px-8 md:px-20 py-6 sm:py-12 md:py-20 flex flex-col gap-12">
        <p className="text-lg leading-8">
          Now it's time to shape your listener's journey. Each topic block is a
          stop on your audio walk, a story, sound, or scene that brings the
          place to life. Arrange the blocks in the order you want them to
          unfold.
        </p>

        {/* Location Cards Grid */}
        <div className="flex flex-row flex-wrap gap-5">
          {locations.map((location) => (
            <div
              key={location.id}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(location.id)}
            >
              <LocationBlock
                title={location.title}
                locationSpecificContents={location.locationSpecificContents}
                contentBlocks={location.contentBlocks}
                instructions={location.instructions}
                onInstructionsChange={(value) =>
                  handleInstructionsChange(location.id, value)
                }
                isExpanded={expandedLocationIds.has(location.id)}
                onTitleClick={() => toggleLocation(location.id)}
                locationId={location.id}
                onBlockDragStart={handleDragStart}
                onDelete={() => handleDeleteLocation(location.id)}
                onRemoveBlock={(content, type) =>
                  handleRemoveBlock(location.id, content, type)
                }
                onBlockDragEnd={handleDragEnd}
              />
            </div>
          ))}
          <input
            type="text"
            value={newLocationName}
            onChange={(e) => setNewLocationName(e.target.value)}
            onKeyDown={handleAddLocation}
            placeholder="Add new location..."
            className="p-5 sm:p-10 rounded-2xl text-xl sm:text-2xl italic focus:outline-none focus:ring-2"
            style={{
              color: "rgba(74, 74, 74, 1)",
              border: "3px dashed rgba(243, 132, 60, 1)",
              width: "auto",
              flexGrow: 0,
            }}
          />
        </div>

        {/* Location-Specific Content (Blue Border - Draggable) */}
        <div className="flex flex-wrap gap-7 justify-center">
          {locationSpecificContent
            .filter((content) => !usedBlocksSet.has(content))
            .map((content, index) => (
              <div
                key={index}
                draggable
                onDragStart={() => handleDragStart(content, "location")}
                className="w-full md:w-[calc(50%-14px)] h-auto border-2 border-primary-dark rounded-2xl flex items-start self-center cursor-move hover:shadow-lg transition-shadow"
                style={{
                  padding: "clamp(15px, 5vw, 40px) clamp(10px, 10vw, 40px)",
                }}
              >
                <p className="text-base leading-6 h-auto self-stretch">
                  {content}
                </p>
              </div>
            ))}
        </div>

        {/* Generated Content Blocks (Green Border - Draggable) */}
        <div className="flex flex-wrap gap-5 justify-between">
          {generatedContent
            .filter((content) => !usedBlocksSet.has(content))
            .map((content, index) => (
              <div
                key={index}
                draggable
                onDragStart={() => handleDragStart(content, "content")}
                className="w-full md:w-[calc(33.333%-14px)] px-5 sm:px-10 border-2 border-highlight-primary rounded-2xl cursor-move hover:shadow-lg transition-shadow"
                style={{
                  padding: "clamp(15px, 5vw, 40px) clamp(10px, 10vw, 40px)",
                }}
              >
                <p className="text-base leading-6">{content}</p>
              </div>
            ))}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center">
          <button
            onClick={() => navigate("/archive")}
            className="px-5 sm:px-10 py-3 sm:py-5 bg-white text-primary-dark font-bold text-lg sm:text-2xl rounded-2xl border-2 border-primary-dark hover:bg-gray-50 transition-colors flex items-center gap-5"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 3.33334V12.6667M3.33333 8.00001H12.6667"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Add More Content
          </button>
          <button
            onClick={() => navigate("/audio")}
            className="px-5 sm:px-10 py-3 sm:py-5 bg-primary-dark text-text-light font-bold text-lg sm:text-2xl rounded-2xl border-2 border-primary-dark hover:bg-primary-dark/90 transition-colors"
          >
            Create Audio
          </button>
        </div>
      </main>
    </div>
  );
}
