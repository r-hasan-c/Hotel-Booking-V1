import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeftRight,
  Building2,
  FileText,
  MapPin,
  Palmtree,
  Plane,
  Search,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBox() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("flight");
  const [tripType, setTripType] = useState("one-way");

  //Flight hotel  visa and tours form
  const [flightForm, setFlightForm] = useState({
    from: "Dhaka",
    to: "Cox's Bazar",
    departure: "",
    returnDate: "",
    travelers: "1",
    tclass: "Economy",
  });

  const [hotelForm, setHotelForm] = useState({
    destination: "",
    checkin: "",
    checkout: "",
    guests: "1",
    rooms: "1",
  });

  const [tourForm, setTourForm] = useState({
    destination: "",
    startDate: "",
    travelers: "1",
  });

  const [visaForm, setVisaForm] = useState({
    nationality: "",
    visaType: "",
    destination: "",
  });

  // Input handlers
  const handleChange = (setForm) => (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Flight swap
  const handleSwap = () => {
    setFlightForm((prev) => ({
      ...prev,
      from: prev.to,
      to: prev.from,
    }));
  };

  // Tab switch
  const handleTabChange = (value) => {
    setActiveTab(value);
  };

  // Submit Handlers
  const handleFlightSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      from: flightForm.from,
      to: flightForm.to,
      place: flightForm.to,
      tripType,
      departure: flightForm.departure,
      travelers: flightForm.travelers,
      class: flightForm.tclass,
    });
    if (tripType === "round-way") params.set("return", flightForm.returnDate);
    navigate(`/flight?${params.toString()}`);
  };

  const handleHotelSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(hotelForm);
    navigate(`/hotel?${params.toString()}`);
  };

  const handleTourSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(tourForm);
    navigate(`/tour?${params.toString()}`);
  };

  const handleVisaSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(visaForm);
    navigate(`/visa?${params.toString()}`);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-background/95 backdrop-blur-xl rounded-2xl shadow-elevated p-6 border border-white/10">
        <Tabs value={activeTab} onValueChange={handleTabChange}>
          {/* ---------- TABS ---------- */}
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-6 bg-muted/50 backdrop-blur-sm">
            <TabsTrigger
              value="flight"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Plane className="h-4 w-4 mr-2" /> Flight
            </TabsTrigger>
            <TabsTrigger
              value="hotel"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Building2 className="h-4 w-4 mr-2" /> Hotel
            </TabsTrigger>
            <TabsTrigger
              value="tour"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Palmtree className="h-4 w-4 mr-2" /> Tour
            </TabsTrigger>
            <TabsTrigger
              value="visa"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <FileText className="h-4 w-4 mr-2" /> Visa
            </TabsTrigger>
          </TabsList>

          {/* ---------- FLIGHT ---------- */}
          <TabsContent value="flight" className="mt-6">
            <form onSubmit={handleFlightSubmit}>
              <div className="flex gap-6 mb-6">
                {["one-way", "round-way", "multi-city"].map((type) => (
                  <label
                    key={type}
                    className="flex items-center font-medium  gap-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      value={type}
                      checked={tripType === type}
                      onChange={() => setTripType(type)}
                    />
                    {type.replace("-", " ")}
                  </label>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                <div className="md:col-span-3">
                  <Label>FROM</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <Input
                      name="from"
                      value={flightForm.from}
                      onChange={handleChange(setFlightForm)}
                      className="pl-10 h-12"
                    />
                  </div>
                </div>

                <div className="md:col-span-1 flex justify-center mb-8">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={handleSwap}
                    className="rounded-full"
                  >
                    <ArrowLeftRight className="h-4 w-4" />
                  </Button>
                </div>

                <div className="md:col-span-3">
                  <Label>TO</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <Input
                      name="to"
                      value={flightForm.to}
                      onChange={handleChange(setFlightForm)}
                      className="pl-10 h-12"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <Label>DEPARTURE DATE</Label>
                  <Input
                    type="date"
                    name="departure"
                    value={flightForm.departure}
                    onChange={handleChange(setFlightForm)}
                    className="h-12"
                  />
                </div>

                {tripType === "round-way" && (
                  <div className="md:col-span-2">
                    <Label>RETURN DATE</Label>
                    <Input
                      type="date"
                      name="returnDate"
                      value={flightForm.returnDate}
                      onChange={handleChange(setFlightForm)}
                      className="h-12"
                    />
                  </div>
                )}

                <div className="md:col-span-2">
                  <Label>TRAVELERS</Label>
                  <Input
                    name="travelers"
                    value={flightForm.travelers}
                    onChange={handleChange(setFlightForm)}
                    className="h-12"
                  />
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full mt-6 h-14 text-lg bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 shadow-glow"
              >
                <Search className="mr-2 h-5 w-5" /> Search Flights
              </Button>
            </form>
          </TabsContent>

          {/* ---------- 🏨 HOTEL ---------- */}
          <TabsContent value="hotel" className="mt-6">
            <form
              onSubmit={handleHotelSubmit}
              className="grid grid-cols-1 md:grid-cols-5 gap-4"
            >
              <div>
                <Label>DESTINATION</Label>
                <Input
                  name="destination"
                  value={hotelForm.destination}
                  onChange={handleChange(setHotelForm)}
                  placeholder="City or Hotel Name"
                />
              </div>
              <div>
                <Label>CHECK-IN</Label>
                <Input
                  type="date"
                  name="checkin"
                  value={hotelForm.checkin}
                  onChange={handleChange(setHotelForm)}
                />
              </div>
              <div>
                <Label>CHECK-OUT</Label>
                <Input
                  type="date"
                  name="checkout"
                  value={hotelForm.checkout}
                  onChange={handleChange(setHotelForm)}
                />
              </div>
              <div>
                <Label>GUESTS</Label>
                <Input
                  name="guests"
                  value={hotelForm.guests}
                  onChange={handleChange(setHotelForm)}
                />
              </div>
              <div>
                <Label>ROOMS</Label>
                <Input
                  name="rooms"
                  value={hotelForm.rooms}
                  onChange={handleChange(setHotelForm)}
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full md:col-span-5 mt-4 h-14 text-lg bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 shadow-glow"
              >
                <Search className="mr-2 h-5 w-5" /> Search Hotels
              </Button>
            </form>
          </TabsContent>

          {/* ---------- 🌴 TOUR ---------- */}
          <TabsContent value="tour" className="mt-6">
            <form
              onSubmit={handleTourSubmit}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              <div>
                <Label>DESTINATION</Label>
                <Input
                  name="destination"
                  value={tourForm.destination}
                  onChange={handleChange(setTourForm)}
                />
              </div>
              <div>
                <Label>START DATE</Label>
                <Input
                  type="date"
                  name="startDate"
                  value={tourForm.startDate}
                  onChange={handleChange(setTourForm)}
                />
              </div>
              <div>
                <Label>TRAVELERS</Label>
                <Input
                  name="travelers"
                  value={tourForm.travelers}
                  onChange={handleChange(setTourForm)}
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full md:col-span-3 mt-4 h-14 text-lg bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 shadow-glow"
              >
                <Search className="mr-2 h-5 w-5" /> Search Tours
              </Button>
            </form>
          </TabsContent>

          {/* ---------- 📄 VISA ---------- */}
          <TabsContent value="visa" className="mt-6">
            <form
              onSubmit={handleVisaSubmit}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              <div>
                <Label>NATIONALITY</Label>
                <Input
                  name="nationality"
                  value={visaForm.nationality}
                  onChange={handleChange(setVisaForm)}
                  placeholder="e.g. Bangladesh"
                />
              </div>
              <div>
                <Label>Visa Type</Label>
                <Input
                  name="visaType"
                  value={visaForm.visaType}
                  onChange={handleChange(setVisaForm)}
                  placeholder="e.g. Student"
                />
              </div>
              <div>
                <Label>DESTINATION</Label>
                <Input
                  name="destination"
                  value={visaForm.destination}
                  onChange={handleChange(setVisaForm)}
                  placeholder="e.g. France"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full md:col-span-3 mt-4 h-14 text-lg bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 shadow-glow"
              >
                <Search className="mr-2 h-5 w-5" /> Check Visa
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
