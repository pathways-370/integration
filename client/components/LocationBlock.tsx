interface LocationBlockProps {
  title: string;
  locationSpecificContent?: string;
  contentBlocks?: string[];
  audioDuration?: string;
  instructions?: string;
  onInstructionsChange?: (value: string) => void;
  isExpanded?: boolean;
  onTitleClick?: () => void;
  locationId?: string;
  onBlockDragStart?: (content: string, type: 'location' | 'content', sourceLocationId: string) => void;
}

export function LocationBlock({
  title,
  locationSpecificContent,
  contentBlocks = [],
  audioDuration = "~ 3 mins long audio",
  instructions = "",
  onInstructionsChange,
  isExpanded = false,
  onTitleClick,
  locationId,
  onBlockDragStart,
}: LocationBlockProps) {
  if (!isExpanded) {
    return (
      <div
        className="w-full p-10 border-2 rounded-2xl bg-white cursor-pointer hover:shadow-md transition-shadow location-title"
        style={{ borderColor: "rgba(155, 155, 155, 1)" }}
        onClick={onTitleClick}
      >
        <h3 className="text-4xl font-bold">{title}</h3>
      </div>
    );
  }

  return (
    <div
      className="p-10 flex flex-col gap-5 rounded-2xl bg-white location-title"
      style={{ border: "2px solid rgba(155, 155, 155, 1)" }}
      onClick={(e) => e.stopPropagation()}
    >
      <h3 className="text-4xl font-bold cursor-pointer hover:shadow-md transition-shadow" onClick={onTitleClick}>{title}</h3>

      {/* Main content container with blue border */}
      <div className="p-10 flex flex-col gap-10 rounded-2xl border-2 border-primary-dark bg-white shadow-md">
        {/* Location-specific content */}
        {locationSpecificContent && (
          <div
            draggable
            onDragStart={() => onBlockDragStart?.(locationSpecificContent, 'location', locationId!)}
            className="flex justify-center items-center gap-2.5 w-full cursor-move hover:shadow-md transition-shadow rounded-lg p-2"
          >
            <p className="flex-1 text-xl leading-8">{locationSpecificContent}</p>
          </div>
        )}

        {/* Content blocks with green borders */}
        {contentBlocks.length > 0 && (
          <div className="flex flex-col gap-5 w-full">
            {contentBlocks.map((content, index) => (
              <div
                key={index}
                draggable
                onDragStart={() => onBlockDragStart?.(content, 'content', locationId!)}
                className="p-5 md:px-10 flex flex-col gap-5 rounded-2xl border-2 border-highlight-primary bg-highlight-primary/10 cursor-move hover:shadow-md transition-shadow"
              >
                <p className="text-lg leading-7">{content}</p>
              </div>
            ))}
          </div>
        )}

        {/* Audio duration */}
        {contentBlocks.length > 0 && (
          <div className="flex items-center gap-2.5 w-full">
            <p className="text-lg" style={{ color: "rgba(155, 155, 155, 1)" }}>{audioDuration}</p>
          </div>
        )}
      </div>

      {/* Instructions section */}
      <div className="p-10 flex flex-col gap-5 rounded-2xl border-2 border-primary-dark bg-white shadow-md">
        <div className="flex flex-col gap-2 w-full">
          <label className="text-lg">Add instructions on how to move to the next space.</label>
          <div className="relative">
            <textarea
              value={instructions}
              onChange={(e) => onInstructionsChange?.(e.target.value)}
              placeholder="Walk over to the elevator, and take it down to the basement."
              className="w-full min-h-[80px] px-4 py-3 border border-border rounded-md text-base resize-none focus:outline-none focus:ring-2 focus:ring-primary-dark"
              rows={3}
            />
            <svg
              className="absolute bottom-2 right-2 w-2 h-2 text-text-dark/50 pointer-events-none"
              viewBox="0 0 8 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.523 0.353546L0.353516 6.52303M6.98064 3.89592L3.8959 6.98066"
                stroke="currentColor"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
