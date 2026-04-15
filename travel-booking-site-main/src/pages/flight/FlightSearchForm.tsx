"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeftRight, Plane, Users } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function FlightSearchForm() {
  const [activeTab, setActiveTab] = useState("One Way");
  const navigate = useNavigate();
  const searchParams = new URLSearchParams();

  const currentDate = new Date();
  const formattedDate = currentDate.toISOString().split("T")[0];

  // --- Form state ---
  const [form, setForm] = useState({
    from: "Dhaka",
    to: "Cox's Bazar",
    fromAirport: "hazrat shahjalal...",
    toAirport: "coxs bazar...",
    departure: "2025-10-22",
    returnDate: "2025-10-23",
    travelers: 1,
    tclass: "Economy",
  });

  // --- Handlers ---
  const handleSwap = () => {
    setForm((prev) => ({
      ...prev,
      from: prev.to,
      to: prev.from,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    searchParams.set("from", form.from);
    searchParams.set("to", form.to);
    searchParams.set("departure", form.departure);
    if (activeTab === "Round Way") searchParams.set("return", form.returnDate);
    searchParams.set("travelers", form.travelers);
    searchParams.set("class", form.tclass);
    searchParams.set("type", activeTab.toLowerCase().replace(" ", ""));

    navigate(`/flight?${searchParams.toString()}`);
  };

  // --- UI Components ---
  const getTripTypeClass = (type) => {
    const base =
      "px-4 py-2 text-xs md:text-sm font-semibold transition-[--transition-smooth] cursor-pointer rounded-t-[--radius]";
    if (type === activeTab) {
      return `${base} text-primary border-b-2 border-primary`;
    }
    return `${base} text-muted-foreground hover:text-foreground`;
  };

  const InputField = ({ title, value, detail, icon, onSwap }) => (
    <div className="p-2 md:p-4 w-full transition-all">
      <label className="block text-xs font-medium uppercase text-muted-foreground mb-1">
        {title}
      </label>
      <div className="flex items-center space-x-2 relative">
        {icon && <Plane className="w-5 h-5 text-primary" />}
        <div className="flex-1">
          <input
            type="text"
            value={value}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                [title.toLowerCase()]: e.target.value,
              }))
            }
            className="bg-transparent font-bold text-foreground text-sm md:text-xl w-full outline-none"
          />
          <p className="text-sm text-muted-foreground truncate">{detail}</p>
        </div>
        {onSwap && (
          <button
            onClick={onSwap}
            type="button"
            className={`absolute ${
              activeTab !== "Round Way" ? "-left-7" : "right-32"
            }  top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-background border border-border text-primary shadow-sm hover:bg-muted transition-[--transition-smooth]`}
            aria-label="Swap origin and destination"
          >
            <ArrowLeftRight className="w-4 h-4 mx-auto" />
          </button>
        )}
      </div>
    </div>
  );

  const DateField = ({ title, value, onChange, onClear }) => (
    <div className="p-4 w-full cursor-default">
      <label className="block text-xs font-medium uppercase text-muted-foreground mb-1">
        {title}
      </label>
      <input
        type="date"
        value={value}
        min={formattedDate}
        onChange={(e) => onChange(e.target.value)}
        className="text-xs cursor-pointer  md:text-md font-semibold text-foreground w-full bg-transparent outline-none"
      />
      {onClear && (
        <button
          type="button"
          onClick={onClear}
          className="text-muted-foreground hover:text-destructive text-xs mt-1 transition-[--transition-smooth]"
        >
          Clear
        </button>
      )}
    </div>
  );

  const TravelerClassField = ({ travelers, tclass }) => (
    <div className="p-4 pr-0">
      <label className="block text-xs font-medium uppercase text-muted-foreground mb-1">
        Traveler, Class
      </label>
      <div className="flex items-center space-x-2">
        <Users className="w-5 h-5 text-primary" />
        <div>
          <p className="text-md md:text-xl font-bold text-foreground">
            {travelers} Traveler
          </p>
          <p className="text-sm text-muted-foreground">{tclass}</p>
        </div>
      </div>
    </div>
  );

  // --- Render ---
  return (
    <div className="container mx-auto mb-5 -mt-24 z-10 relative">
      <div className="bg-background rounded-[--radius] shadow-[--shadow-elevated] p-4">
        <form onSubmit={handleSubmit}>
          {/* Trip type tabs */}
          <div className="flex space-x-4 mb-4">
            {["One Way", "Round Way", "Multi City"].map((type) => (
              <div
                key={type}
                onClick={() => setActiveTab(type)}
                className={getTripTypeClass(type)}
              >
                {type}
              </div>
            ))}
          </div>

          {/* Fields */}
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-3">
            {/* From & To */}
            <div className="flex gap-2">
              <div className="border border-border rounded-[--radius] bg-background hover:shadow-md transition-[--transition-smooth] cursor-pointer">
                <InputField
                  title="From"
                  value={form.from}
                  detail={form.fromAirport}
                  icon
                />
              </div>

              <div className="border border-border rounded-[--radius] bg-background hover:shadow-md transition-[--transition-smooth] cursor-pointer relative">
                <InputField
                  title="To"
                  value={form.to}
                  detail={form.toAirport}
                  onSwap={handleSwap}
                  icon
                />
              </div>
            </div>

            {/* Dates */}
            <div className="flex gap-2 md:gap-1">
              <div
                className={`w-full ${
                  activeTab !== "Round Way" ? "md:w-[160px]" : "md:w-[140px]"
                }  border border-border ${
                  activeTab !== "Round Way"
                    ? "rounded-[--radius]"
                    : "rounded-l-[--radius]"
                }  bg-background hover:shadow-md transition-[--transition-smooth] cursor-pointer`}
              >
                <DateField
                  title="Departure Date"
                  value={form.departure}
                  onChange={(val) =>
                    setForm((prev) => ({ ...prev, departure: val }))
                  }
                  onClear={() =>
                    setForm((prev) => ({ ...prev, departure: "" }))
                  }
                />
              </div>

              {activeTab === "Round Way" && (
                <div className="w-full md:w-[150px] border border-border rounded-r-[--radius] bg-background hover:shadow-md transition-[--transition-smooth] cursor-pointer relative">
                  <DateField
                    title="Return Date"
                    value={form.returnDate}
                    onChange={(val) =>
                      setForm((prev) => ({ ...prev, returnDate: val }))
                    }
                    onClear={() =>
                      setForm((prev) => ({ ...prev, returnDate: "" }))
                    }
                  />
                </div>
              )}
            </div>

            {/* Traveler + Submit */}
            <div className="flex gap-2 md:gap-1 items-center">
              <div className="w-full border border-border rounded-[--radius] bg-background hover:shadow-md transition-[--transition-smooth] cursor-pointer">
                <TravelerClassField
                  travelers={form.travelers}
                  tclass={form.tclass}
                />
              </div>

              <Button
                type="submit"
                className="w-full md:w-32 py-8 font-bold text-lg rounded-[--radius] bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all shadow-lg hover:shadow-xl"
              >
                Search
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
