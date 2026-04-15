import { SearchSlash } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Aside from "../flight/Aside";
import FlightSearchForm from "../flight/FlightSearchForm";
import FlightTimeline from "../flight/FlightTimeline";
import FlightTop from "../flight/FlightTop";

interface Flight {
  id: number;
  airline: string;
  from: string;
  to: string;
  price: number;
  duration: string;
}

const sampleFlights: Flight[] = [
  {
    id: 1,
    airline: "Biman Bangladesh",
    from: "DAC",
    to: "CXB",
    price: 120,
    duration: "1h 10m",
  },
  {
    id: 2,
    airline: "US-Bangla",
    from: "DAC",
    to: "CGP",
    price: 90,
    duration: "55m",
  },
  {
    id: 3,
    airline: "NovoAir",
    from: "DAC",
    to: "ZYL",
    price: 80,
    duration: "50m",
  },
];

export default function FlightSearchPage() {
  const [maxPrice, setMaxPrice] = useState(150);
  const [sort, setSort] = useState("lowToHigh");

  const filteredFlights = sampleFlights
    .filter((f) => f.price <= maxPrice)
    .sort((a, b) =>
      sort === "lowToHigh" ? a.price - b.price : b.price - a.price
    );

  const [searchParams] = useSearchParams();
  const place = searchParams.get("place");
  return (
    <section className="min-h-screen bg-muted text-foreground flex flex-col">
      <FlightTop place={place} />

      <div className="container mx-auto   flex flex-col-reverse md:flex-row p-2 md:p-8 gap-8">
        <Aside
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          setSort={setSort}
        />

        {/* ====== Flight Results ====== */}
        <main className=" max-w-5xl">
          {/* Search Bar - */}
          <FlightSearchForm />

          <div className="grid gap-6 ">
            {filteredFlights.map((flight) => (
              // Flight Car
              <div
                key={flight.id}
                className="bg-card rounded-[--radius] shadow-[--shadow-card] p-3 py-5 md:p-6 flex justify-between items-center border border-border transition-[--transition-smooth] hover:shadow-[--shadow-card-hover] hover:border-primary/50"
              >
                <div className="flex gap-3">
                  <img src="/BS.png" alt="novo" className="w-10 md:w-14" />
                  <div>
                    <h3 className="font-bold  text-sm md:text-xl text-primary">
                      {flight.airline}
                    </h3>
                    <p className="hidden md:block md:text-base text-sm text-muted-foreground mt-1">
                      <span className="font-mono text-foreground/80">
                        {flight.from}
                      </span>{" "}
                      →{" "}
                      <span className="font-mono text-foreground/80">
                        {flight.to}
                      </span>
                      <span className="ml-3 text-sm text-accent-foreground/70">
                        ({flight.duration})
                      </span>
                    </p>
                  </div>
                </div>
                <FlightTimeline
                  departureTime="13:15"
                  arrivalTime="14:20"
                  originCode="DAC"
                  destinationCode="CXB"
                  duration="1h 5m"
                  stops="Non Stop"
                />
                <div className="flex flex-col text-right">
                  <span className="text-xs md:text-balance">Starting from</span>
                  <h2>
                    BDT
                    <span className="text-md md:text-2xl font-extrabold text-accent bg-[--gradient-accent] bg-clip-text  p-1">
                      {flight.price}
                    </span>
                  </h2>
                </div>
              </div>
            ))}

            {filteredFlights.length === 0 && (
              <div className="text-center text-muted-foreground bg-card p-10 rounded-[--radius] shadow-[--shadow-card] mt-8">
                <SearchSlash className="w-10 h-10 mx-auto mb-4 text-muted-foreground/50" />
                <p className="text-lg">
                  No flights found matching your criteria.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </section>
  );
}
