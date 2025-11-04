import { useNavigate } from "react-router-dom";
import { Header } from "../components/Header";

export default function Studio() {
  const navigate = useNavigate();

  const locations = [
    "Subway Tracks",
    "The Money Room",
    "The Secret Lost and Found",
    "The Communication Room",
  ];

  const locationSpecificContent = [
    "Beneath the building, the hum of the city pulses, a reminder that everything above is connected to what moves below. The tracks tell stories of workers, travelers, and the invisible rhythms of urban life.",
    "Once, this space held the heartbeat of the city's transit economy. Millions in coins counted and sorted daily. The air buzzed with mechanical whirring and the scent of metal and oil.",
    "Deep in the corridors, forgotten things told their own stories; umbrellas, books, rings, and half-written letters. Each item waiting to be claimed, a snapshot of a moment lost in the city's flow.",
    "Hidden behind reinforced doors, this room once connected all of New York's subway signals and communications. Wires and voices intertwined. Operators sending invisible messages through the city's veins.",
  ];

  const generatedContent = [
    "Beneath 370 Jay Street runs one of the earliest sections of Brooklyn's subway network, built to link boroughs and workers in the 1930s.",
    "For nearly half a century, this room was where every subway coin in New York ended its journey.",
    "Hidden within the building's lower corridors, the Lost Property Office quietly held fragments of millions of New Yorkers' days.",
    "The tunnels were carved by hand and machine, layered with decades of dust and echoes from passing trains.",
    "Thousands of tokens clinked through counting machines each day, guarded behind reinforced walls.",
    "Look to your left, in the corner you can image a bird cage that once held a peacock left on the subway train one summer afternoon. Who came back to claim it?",
    "These tracks carried not just commuters, but the pulse of a city learning to move as one.",
    "The space once buzzed with the rhythms of precision — human and mechanical keeping the city's transit economy alive.",
    "Back then lot of books were left on the trains. Imagine a stack high book from various authors.",
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="px-8 md:px-20 py-12 md:py-20 flex flex-col gap-12">
        <p className="text-2xl leading-8">
          Now it's time to shape your listener's journey. Each topic block is a stop on your audio
          walk, a story, sound, or scene that brings the place to life. Arrange the blocks in the
          order you want them to unfold.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {locations.map((location, index) => (
            <div key={index} className="p-10 border-2 rounded-2xl bg-white" style={{ borderColor: "rgba(155, 155, 155, 1)" }}>
              <h3 className="text-4xl font-bold">{location}</h3>
            </div>
          ))}
          <div className="p-10 border-2 border-dashed border-border rounded-2xl">
            <p className="text-2xl text-gray-400 italic">Add new location...</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-7 justify-center">
          {locationSpecificContent.map((content, index) => (
            <div
              key={index}
              className="w-full md:w-[calc(50%-14px)] h-auto p-10 border-2 border-primary-dark rounded-2xl flex items-start self-center"
            >
              <p className="text-lg h-auto self-stretch">{content}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-5 justify-between">
          {generatedContent.map((content, index) => (
            <div key={index} className="w-full md:w-[calc(33.333%-14px)] p-10 border-2 border-highlight-primary rounded-2xl">
              <p className="text-lg leading-7">{content}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center">
          <button className="px-10 py-5 bg-white text-primary-dark font-bold text-2xl rounded-2xl border-2 border-primary-dark hover:bg-gray-50 transition-colors flex items-center gap-5">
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
            className="px-10 py-5 bg-primary-dark text-text-light font-bold text-2xl rounded-2xl border-2 border-primary-dark hover:bg-primary-dark/90 transition-colors"
          >
            Create Audio
          </button>
        </div>
      </main>
    </div>
  );
}
