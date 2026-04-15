interface FlightTimelineProps {
  departureTime: string;
  arrivalTime: string;
  originCode: string;
  destinationCode: string;
  duration: string;
  stops: string;
}

export default function FlightTimeline({
  departureTime,
  arrivalTime,
  originCode,
  destinationCode,
  duration,
  stops,
}: FlightTimelineProps) {
  return (
    <div className="flex items-center  justify-between md:min-w-[300px] text-center">
      {/* 1. Departure Time & Code */}
      <div className="flex flex-col items-center">
        <span className="text-sm md:text-2xl font-bold text-foreground">
          {departureTime}
        </span>
        <span className="text-sm text-muted-foreground font-mono">
          {originCode}
        </span>
      </div>

      {/* 2. Timeline Bar with Details */}
      <div className="flex-1 mx-4 flex flex-col items-center relative">
        {/* Duration */}
        <span className=" text-xs md:text-sm font-medium text-muted-foreground mb-1">
          {duration}
        </span>

        {/* Line and Circles */}
        <div className="relative w-24 md:w-full h-px bg-border flex items-center justify-between">
          {/* Line */}
          <div className="absolute inset-x-0 h-0.5 bg-primary/50" />

          {/* Origin Dot (Themed) */}
          <div className="w-3 h-3 rounded-full bg-background border-2 border-primary/70 relative z-10" />

          {/* Destination Dot (Themed) */}
          <div className="w-3 h-3 rounded-full bg-background border-2 border-primary/70 relative z-10" />
        </div>

        <span className="text-sm text-muted-foreground/80 mt-1">{stops}</span>
      </div>

      {/* 3. Arrival Time & Code */}
      <div className="flex flex-col items-center">
        <span className="text-sm md:text-2xl font-bold text-foreground">
          {arrivalTime}
        </span>
        <span className="text-sm md:text-sm text-muted-foreground font-mono">
          {destinationCode}
        </span>
      </div>
    </div>
  );
}

// --- Usage Example ---
/*
<FlightTimeline
  departureTime="13:15"
  arrivalTime="14:20"
  originCode="DAC"
  destinationCode="CXB"
  duration="1h 5m"
  stops="Non Stop"
/>
*/
