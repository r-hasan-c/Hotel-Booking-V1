import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";

export default function FlightTop({ place }) {
  const initialVideoPath = `/videos/${place}.mp4`;
  const defaultVideoPath = `/videos/Default.mp4`;

  const [videoSrc, setVideoSrc] = useState(initialVideoPath);

  useEffect(() => {
    setVideoSrc(initialVideoPath);
  }, [place]);

  const handleVideoError = (e) => {
    if (videoSrc !== defaultVideoPath) {
      console.log(
        `Video for "${place}" not found. Switching to default video.`
      );
      setVideoSrc(defaultVideoPath);
    }
  };
  return (
    <div className="relative w-full h-[450px] overflow-hidden">
      <video
        key={videoSrc}
        className="absolute inset-0 w-full h-full object-cover filter "
        autoPlay
        muted
        loop
        src={videoSrc}
        onError={handleVideoError}
      />
      <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center text-primary-foreground">
        <h1 className="text-5xl font-extrabold mb-3 drop-shadow-[0_0_10px_hsl(213_94%_50%_/_0.5)]">
          Find Your Next Flight to {place}
        </h1>
        <p className="text-xl font-light">
          Book flights to your favorite destinations easily
        </p>

        <div className="w-full mt-10 max-w-sm min-w-[200px]">
          <div className="relative flex items-center">
            {/* Icon: Use muted-foreground for a subtle color */}
            <Search className="absolute w-5 h-5 top-1/2 -translate-y-1/2 left-3 text-primary" />

            <input
              className="
            w-full 
            bg-input 
            placeholder:text-muted-foreground 
            text-foreground 
            text-sm 
            border border-input 
            rounded-[--radius] 
            pl-10 pr-3 py-3
            transition-[--transition-smooth]
            focus:outline-none 
            focus:ring-2 
            focus:ring-ring 
            focus:ring-offset-2 
            focus:ring-offset-background 
            shadow-inner 
            hover:border-primary/50
          "
              placeholder="Search flight, categories..."
            />

            <Button
              className="
            rounded-[calc(var(--radius)-2px)] 
            bg-accent 
            py-4 px-4 
            border border-transparent 
            text-center 
            text-sm 
            font-semibold
            text-primary-foreground 
            transition-[--transition-smooth]
            shadow-md 
            hover:shadow-lg 
            hover:bg-primary/90 
            active:scale-[0.98]
            disabled:pointer-events-none 
            disabled:opacity-50 
            ml-2
          "
              type="button"
            >
              Search
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
