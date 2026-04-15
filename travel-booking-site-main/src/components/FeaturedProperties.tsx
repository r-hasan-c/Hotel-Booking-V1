import { Star, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";

const properties = [
  {
    id: 1,
    name: "Oceanfront Paradise Resort",
    location: "Maldives",
    image: property1,
    rating: 9.4,
    reviews: 1842,
    price: 329,
    originalPrice: 450,
    badge: "Genius Deal",
  },
  {
    id: 2,
    name: "Heritage Boutique Hotel",
    location: "Prague, Czech Republic",
    image: property2,
    rating: 9.1,
    reviews: 956,
    price: 145,
    originalPrice: 210,
    badge: "Limited Time",
  },
  {
    id: 3,
    name: "Downtown Executive Suites",
    location: "London, United Kingdom",
    image: property3,
    rating: 8.9,
    reviews: 2103,
    price: 189,
    originalPrice: 265,
    badge: "Popular",
  },
];

const FeaturedProperties = () => {
  return (
    <section className="py-16">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Deals you'll love</h2>
        <p className="text-muted-foreground mb-8">Save on stays at these featured properties</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <a
              key={property.id}
              href="#"
              className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground font-semibold">
                  {property.badge}
                </Badge>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                  {property.name}
                </h3>
                
                <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
                  <MapPin className="h-4 w-4" />
                  <span>{property.location}</span>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1 bg-primary text-primary-foreground px-2 py-1 rounded-md font-semibold text-sm">
                    <Star className="h-4 w-4 fill-current" />
                    <span>{property.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({property.reviews.toLocaleString()} reviews)
                  </span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-primary">
                    ${property.price}
                  </span>
                  <span className="text-sm text-muted-foreground line-through">
                    ${property.originalPrice}
                  </span>
                  <span className="text-sm text-muted-foreground">per night</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
