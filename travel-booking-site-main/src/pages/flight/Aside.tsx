import { ChevronsUpDown, Moon, Sun, Sunrise, Sunset } from "lucide-react";
import { useState } from "react";

// Mock data for the Airlines Checkboxes
const airlineData = [
  { name: "US-Bangla Airlines", price: "৳ 9,524", id: "usbangla" },
  { name: "Biman Bangladesh Airlines", price: "৳ 10,002", id: "biman" },
  { name: "NOVOAIR", price: "৳ 9,660", id: "novoair" },
  { name: "Air Astra", price: "৳ 9,528", id: "airastra" },
];

// Reusable Section Header Component
const FilterSectionHeader = ({ title, showReset = false }) => (
  <div className="flex justify-between items-center mb-4 cursor-pointer">
    <h3 className="text-lg font-bold text-foreground">{title}</h3>
    <div className="flex items-center space-x-2">
      {showReset && (
        <button className="text-primary text-sm font-semibold hover:opacity-80 transition-[--transition-smooth]">
          Reset
        </button>
      )}
      <ChevronsUpDown className="w-4 h-4 text-muted-foreground" />
    </div>
  </div>
);

// Reusable Time Slot Button Component
const TimeSlotButton = ({ time, icon: Icon, active, onClick }) => (
  <button
    onClick={onClick}
    className={`
      flex flex-col items-center justify-center p-2 
      rounded-md border text-sm text-center
      transition-[--transition-smooth]
      ${
        active
          ? "bg-primary text-primary-foreground border-primary shadow-md"
          : "bg-background text-muted-foreground border-input hover:bg-muted"
      }
    `}
  >
    <Icon className="w-4 h-4 mb-1" />
    <span className="text-xs">{time}</span>
  </button>
);

export default function FlightFilters() {
  const [selectedDepartureTimes, setSelectedDepartureTimes] = useState([]);
  const [selectedRefundability, setSelectedRefundability] =
    useState("nonRefundable");

  const toggleTime = (time) => {
    setSelectedDepartureTimes((prev) =>
      prev.includes(time) ? prev.filter((t) => t !== time) : [...prev, time]
    );
  };

  const timeSlots = [
    { time: "12 AM - 06 AM", icon: Moon, value: "early" },
    { time: "06 AM - 12 PM", icon: Sunrise, value: "morning" },
    { time: "12 PM - 06 PM", icon: Sun, value: "afternoon" },
    { time: "06 PM - 12 AM", icon: Sunset, value: "night" },
  ];

  // --- Price Range Filter ---
  const PriceRangeFilter = () => (
    <div className="pb-6 border-b border-border mb-6">
      <FilterSectionHeader title="Price Range" showReset={true} />
      <div className="text-sm text-muted-foreground mb-4">
        Starts from **৳ 9,524 - ৳ 12,151** against your search.
      </div>

      {/* --- Simplified Range Slider Component --- */}
      <div className="relative h-2 w-full bg-muted rounded-full mb-3">
        {/* The filled part of the track */}
        <div
          className="absolute h-full rounded-full bg-primary"
          style={{ left: "10%", right: "20%" }} // Example fill (80% wide, 10% offset)
        />
        {/* Mock Thumbs */}
        <div
          className="absolute top-1/2 -translate-y-1/2 h-5 w-5 rounded-full border-2 border-primary bg-background shadow-md cursor-pointer"
          style={{ left: "calc(10% - 10px)" }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 h-5 w-5 rounded-full border-2 border-primary bg-background shadow-md cursor-pointer"
          style={{ right: "calc(20% - 10px)" }}
        />
      </div>

      <div className="text-center font-semibold text-foreground">
        BDT 9,524 - BDT 12,151
      </div>
    </div>
  );

  // --- Flight Schedules Filter ---
  const FlightSchedulesFilter = () => (
    <div className="pb-6 border-b border-border mb-6">
      <FilterSectionHeader title="Flight Schedules" showReset={true} />

      {/* Departure / Arrival Tabs */}
      <div className="flex mb-4 p-1 rounded-[--radius] bg-muted">
        <button className="flex-1 py-1.5 text-sm font-semibold rounded-[calc(var(--radius)-4px)] bg-background text-primary shadow-sm transition-[--transition-smooth]">
          Departure
        </button>
        <button className="flex-1 py-1.5 text-sm font-semibold rounded-[calc(var(--radius)-4px)] text-muted-foreground hover:text-foreground transition-[--transition-smooth]">
          Arrival
        </button>
      </div>

      {/* Time Slots: Departure Dhaka */}
      <p className="text-sm font-semibold text-foreground mb-2">
        Departure Dhaka:
      </p>
      <div className="grid grid-cols-2 gap-2 mb-4">
        {timeSlots.map(({ time, icon, value }) => (
          <TimeSlotButton
            key={value}
            time={time}
            icon={icon}
            active={selectedDepartureTimes.includes(value)}
            onClick={() => toggleTime(value)}
          />
        ))}
      </div>

      {/* Time Slots: Departure Cox's Bazar (using a simplified, always-available state) */}
      <p className="text-sm font-semibold text-foreground mb-2 mt-4">
        Departure Cox's Bazar: Anytime
      </p>
      <div className="grid grid-cols-2 gap-2">
        {/* Mapping over half the slots for a slightly different visual */}
        {timeSlots.slice(0, 4).map(({ time, icon, value }) => (
          <TimeSlotButton
            key={`cox-${value}`}
            time={time}
            icon={icon}
            active={false} // Always inactive for "Anytime"
            onClick={() => {}}
          />
        ))}
      </div>
    </div>
  );

  // --- Airlines Filter ---
  const AirlinesFilter = () => (
    <div className="pb-6 border-b border-border mb-6">
      <FilterSectionHeader title="Airlines" />
      <div className="space-y-3">
        {airlineData.map((airline) => (
          <div key={airline.id} className="flex items-center justify-between">
            <label
              htmlFor={airline.id}
              className="flex items-center cursor-pointer text-sm text-foreground hover:text-primary transition-[--transition-smooth]"
            >
              <input
                type="checkbox"
                id={airline.id}
                className={`
                  h-4 w-4 rounded 
                  text-primary bg-input border-input 
                  focus:ring-ring focus:ring-offset-background 
                  checked:bg-primary checked:border-primary 
                  mr-2
                `}
              />
              {airline.name}
            </label>
            <span className="text-sm font-semibold text-muted-foreground">
              {airline.price}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  // --- Refundability Filter ---
  const RefundabilityFilter = () => (
    <div className="pb-2">
      <FilterSectionHeader title="Refundability" />
      <div className="space-y-3">
        {["Non Refundable", "Refundable"].map((label) => {
          const value = label.toLowerCase().replace(" ", "");
          return (
            <div key={value} className="flex items-center">
              <input
                type="radio"
                id={value}
                name="refundability"
                value={value}
                checked={selectedRefundability === value}
                onChange={() => setSelectedRefundability(value)}
                className={`
                  h-4 w-4 text-primary bg-input border-input 
                  focus:ring-ring focus:ring-offset-background 
                  checked:bg-primary checked:border-primary 
                  mr-2 cursor-pointer
                `}
              />
              <label
                htmlFor={value}
                className="text-sm text-foreground cursor-pointer"
              >
                {label}
              </label>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <aside className=" hidden md:block h-fit bg-background text-foreground rounded-[--radius] shadow-[--shadow-elevated] p-4   border border-border transition-[--transition-smooth] hover:shadow-[--shadow-card-hover] hover:border-primary/50">
      <PriceRangeFilter />
      <FlightSchedulesFilter />
      <AirlinesFilter />
      <RefundabilityFilter />
    </aside>
  );
}
