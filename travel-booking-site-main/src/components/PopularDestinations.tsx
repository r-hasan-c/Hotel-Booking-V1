import baliImage from "@/assets/destination-bali.jpg";
import newYorkImage from "@/assets/destination-newyork.jpg";
import parisImage from "@/assets/destination-paris.jpg";
import santoriniImage from "@/assets/destination-santorini.jpg";
import { Link } from "react-router-dom";

const destinations = [
  {
    name: "Paris",
    country: "France",
    image: parisImage,
    properties: "2,456 properties",
  },
  {
    name: "Santorini",
    country: "Greece",
    image: santoriniImage,
    properties: "1,234 properties",
  },
  {
    name: "New York",
    country: "United States",
    image: newYorkImage,
    properties: "3,892 properties",
  },
  {
    name: "Bali",
    country: "Indonesia",
    image: baliImage,
    properties: "1,876 properties",
  },
];

const PopularDestinations = () => {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Popular destinations
        </h2>
        <p className="text-muted-foreground mb-8">
          Explore our most-visited cities
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((destination) => (
            <Link
              replace={false}
              key={destination.name}
              to={`flight?place=${destination.name}`}
              className="group relative overflow-hidden rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-1">{destination.name}</h3>
                <p className="text-white/90 text-sm mb-2">
                  {destination.country}
                </p>
                <p className="text-white/80 text-sm">
                  {destination.properties}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;
