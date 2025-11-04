interface LocationBlockProps {
  title: string;
  locationSpecificContents?: string[];
  contentBlocks?: string[];
  audioDuration?: string;
  instructions?: string;
  onInstructionsChange?: (value: string) => void;
  isExpanded?: boolean;
  onTitleClick?: () => void;
  locationId?: string;
  onBlockDragStart?: (
    content: string,
    type: "location" | "content",
    sourceLocationId: string,
  ) => void;
  onDelete?: () => void;
  onRemoveBlock?: (content: string, type: "location" | "content") => void;
  onBlockDragEnd?: (
    sourceLocationId: string | undefined,
    content: string,
    type: "location" | "content",
  ) => void;
}

export function LocationBlock({
  title,
  locationSpecificContents = [],
  contentBlocks = [],
  audioDuration = "~ 3 mins long audio",
  instructions = "",
  onInstructionsChange,
  isExpanded = false,
  onTitleClick,
  locationId,
  onBlockDragStart,
  onDelete,
  onRemoveBlock,
  onBlockDragEnd,
}: LocationBlockProps) {
  if (!isExpanded) {
    return (
      <div
        className="w-full p-5 sm:p-10 border-2 rounded-2xl bg-white cursor-pointer hover:shadow-md transition-shadow location-title flex items-center justify-between group"
        style={{ borderColor: "rgba(155, 155, 155, 1)" }}
        onClick={onTitleClick}
      >
        <h3 className="text-lg sm:text-2xl font-bold pr-3 sm:pr-5">{title}</h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (
              confirm(
                `Delete location "${title}"? Any blocks inside will be returned to the bank.`,
              )
            ) {
              onDelete?.();
            }
          }}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 sm:p-2 hover:bg-red-100 rounded-lg"
          title="Delete location"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M3 5H17M8 9V15M12 9V15M4 5L5 16C5 16.5304 5.21071 17.0391 5.58579 17.4142C5.96086 17.7893 6.46957 18 7 18H13C13.5304 18 14.0391 17.7893 14.4142 17.4142C14.7893 17.0391 15 16.5304 15 16L16 5M7 5V3C7 2.73478 7.10536 2.48043 7.29289 2.29289C7.48043 2.10536 7.73478 2 8 2H12C12.2652 2 12.5196 2.10536 12.7071 2.29289C12.8946 2.48043 13 2.73478 13 3V5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <div
      className="p-5 sm:p-10 flex flex-col gap-5 rounded-2xl bg-white location-title"
      style={{ border: "2px solid rgba(155, 155, 155, 1)" }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between w-full">
        <h3
          className="text-xl sm:text-3xl font-bold cursor-pointer hover:shadow-md transition-shadow"
          onClick={onTitleClick}
        >
          {title}
        </h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (
              confirm(
                `Delete location "${title}"? Any blocks inside will be returned to the bank.`,
              )
            ) {
              onDelete?.();
            }
          }}
          className="p-1 sm:p-2 hover:bg-red-100 rounded-lg transition-colors"
          title="Delete location"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M3 5H17M8 9V15M12 9V15M4 5L5 16C5 16.5304 5.21071 17.0391 5.58579 17.4142C5.96086 17.7893 6.46957 18 7 18H13C13.5304 18 14.0391 17.7893 14.4142 17.4142C14.7893 17.0391 15 16.5304 15 16L16 5M7 5V3C7 2.73478 7.10536 2.48043 7.29289 2.29289C7.48043 2.10536 7.73478 2 8 2H12C12.2652 2 12.5196 2.10536 12.7071 2.29289C12.8946 2.48043 13 2.73478 13 3V5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Main content container with blue border */}
      <div className="p-5 sm:p-10 flex flex-col gap-5 rounded-2xl border-2 border-primary-dark bg-white shadow-md">
        {/* Location-specific content */}
        {locationSpecificContents && locationSpecificContents.length > 0 && (
          <div className="flex flex-col gap-2.5">
            {locationSpecificContents.map((content, index) => (
              <div
                key={index}
                draggable
                onDragStart={() =>
                  onBlockDragStart?.(
                    content,
                    "location",
                    locationId!,
                  )
                }
                onDragEnd={() =>
                  onBlockDragEnd?.(locationId, content, "location")
                }
                className="flex justify-between items-center gap-2.5 w-full cursor-move hover:shadow-md transition-shadow rounded-lg p-1 sm:p-2 group"
              >
                <p className="flex-1 text-base leading-6">
                  {content}
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveBlock?.(content, "location");
                  }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 p-0.5 sm:p-1 hover:bg-gray-200 rounded-lg"
                  title="Remove block"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2ZM7 9C6.44772 9 6 9.44772 6 10C6 10.5523 6.44772 11 7 11C7.55228 11 8 10.5523 8 10C8 9.44772 7.55228 9 7 9ZM10 9C9.44772 9 9 9.44772 9 10C9 10.5523 9.44772 11 10 11C10.5523 11 11 10.5523 11 10C11 9.44772 10.5523 9 10 9ZM13 9C12.4477 9 12 9.44772 12 10C12 10.5523 12.4477 11 13 11C13.5523 11 14 10.5523 14 10C14 9.44772 13.5523 9 13 9Z"
                      fill="rgba(243, 132, 60, 1)"
                    />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Content blocks with green borders */}
        {contentBlocks.length > 0 && (
          <div className="flex flex-col gap-5 w-full">
            {contentBlocks.map((content, index) => (
              <div
                key={index}
                draggable
                onDragStart={() =>
                  onBlockDragStart?.(content, "content", locationId!)
                }
                onDragEnd={() =>
                  onBlockDragEnd?.(locationId, content, "content")
                }
                className="p-3 sm:p-5 md:px-10 flex justify-between items-start gap-5 rounded-2xl border-2 border-highlight-primary bg-highlight-primary/10 cursor-move hover:shadow-md transition-shadow group"
              >
                <p className="text-lg leading-7 flex-1">{content}</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveBlock?.(content, "content");
                  }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 p-0.5 sm:p-1 hover:bg-highlight-primary/20 rounded-lg"
                  title="Remove block"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2ZM7 9C6.44772 9 6 9.44772 6 10C6 10.5523 6.44772 11 7 11C7.55228 11 8 10.5523 8 10C8 9.44772 7.55228 9 7 9ZM10 9C9.44772 9 9 9.44772 9 10C9 10.5523 9.44772 11 10 11C10.5523 11 11 10.5523 11 10C11 9.44772 10.5523 9 10 9ZM13 9C12.4477 9 12 9.44772 12 10C12 10.5523 12.4477 11 13 11C13.5523 11 14 10.5523 14 10C14 9.44772 13.5523 9 13 9Z"
                      fill="currentColor"
                    />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Audio duration */}
        {contentBlocks.length > 0 && (
          <div className="flex items-center gap-2.5 w-full">
            <p className="text-lg" style={{ color: "rgba(155, 155, 155, 1)" }}>
              {audioDuration}
            </p>
          </div>
        )}
      </div>

      {/* Instructions section */}
      <div className="p-5 sm:p-10 flex flex-col gap-5 rounded-2xl border-2 border-primary-dark bg-white shadow-md">
        <div className="flex flex-col gap-2 w-full">
          <label className="text-lg italic">
            Add instructions on how to move to the next space.
          </label>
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
