import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Building2,
  Car,
  ChevronDown,
  CreditCard,
  Gift,
  Globe,
  Hotel,
  MapPin,
  Menu,
  Palmtree,
  Plane,
  Settings,
  Ticket,
  User,
  UserCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80 shadow-sm">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <a
            href="/"
            className="flex items-center gap-2 transition-all hover:scale-105"
          >
            <div className="relative">
              <Building2 className="h-8 w-8 text-primary" />
              <div className="absolute inset-0 bg-primary/20 blur-xl" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              TravelStay
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-2">
            {/* Stays Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="gap-1 font-medium hover:bg-primary/10 hover:text-primary transition-all"
                >
                  <Hotel className="h-4 w-4" />
                  Stays
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-56 bg-popover/95 backdrop-blur-xl"
              >
                <DropdownMenuLabel className="text-primary">
                  Accommodation
                </DropdownMenuLabel>
                <DropdownMenuItem className="cursor-pointer">
                  <Hotel className="mr-2 h-4 w-4" />
                  Hotels & Resorts
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <Building2 className="mr-2 h-4 w-4" />
                  Apartments
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <Palmtree className="mr-2 h-4 w-4" />
                  Vacation Homes
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuSub>
                  <DropdownMenuSubTrigger className="cursor-pointer">
                    <MapPin className="mr-2 h-4 w-4" />
                    By Location
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent className="bg-popover/95 backdrop-blur-xl">
                    <DropdownMenuItem>Beach Properties</DropdownMenuItem>
                    <DropdownMenuItem>City Center</DropdownMenuItem>
                    <DropdownMenuItem>Mountain Retreats</DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Flights Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="gap-1 font-medium hover:bg-primary/10 hover:text-primary transition-all"
                >
                  <Plane className="h-4 w-4" />
                  Flights
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-56 bg-popover/95 backdrop-blur-xl"
              >
                <DropdownMenuLabel className="text-primary">
                  Flight Options
                </DropdownMenuLabel>
                <DropdownMenuItem className="cursor-pointer">
                  <Plane className="mr-2 h-4 w-4" />
                  One Way
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <Plane className="mr-2 h-4 w-4 scale-x-[-1]" />
                  Round Trip
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <MapPin className="mr-2 h-4 w-4" />
                  Multi-City
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer">
                  Special Offers
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Car Rentals */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="gap-1 font-medium hover:bg-primary/10 hover:text-primary transition-all"
                >
                  <Car className="h-4 w-4" />
                  Car Rentals
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-56 bg-popover/95 backdrop-blur-xl"
              >
                <DropdownMenuLabel className="text-primary">
                  Vehicle Types
                </DropdownMenuLabel>
                <DropdownMenuItem className="cursor-pointer">
                  Economy Cars
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  Luxury Vehicles
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  SUVs
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  Electric Cars
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Attractions & Tours */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="gap-1 font-medium hover:bg-primary/10 hover:text-primary transition-all"
                >
                  <Ticket className="h-4 w-4" />
                  Attractions
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="start"
                className="w-56 bg-popover/95 backdrop-blur-xl"
              >
                <DropdownMenuLabel className="text-primary">
                  Experiences
                </DropdownMenuLabel>
                <DropdownMenuItem className="cursor-pointer">
                  <Ticket className="mr-2 h-4 w-4" />
                  Attractions & Tours
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <Palmtree className="mr-2 h-4 w-4" />
                  Activities
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <Gift className="mr-2 h-4 w-4" />
                  Packages
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {/* Currency/Language Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="hidden sm:flex items-center gap-2 hover:bg-primary/10 transition-all"
              >
                <Globe className="h-4 w-4" />
                <span className="font-medium">USD</span>
                <ChevronDown className="h-3 w-3 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-48 bg-popover/95 backdrop-blur-xl"
            >
              <DropdownMenuLabel>Currency</DropdownMenuLabel>
              <DropdownMenuItem className="cursor-pointer">
                USD - US Dollar
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                EUR - Euro
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                GBP - British Pound
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Language</DropdownMenuLabel>
              <DropdownMenuItem className="cursor-pointer">
                English
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                Español
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                Français
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Account Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="hidden sm:flex items-center gap-2 hover:bg-primary/10 transition-all"
              >
                <User className="h-4 w-4" />
                <span className="font-medium">Account</span>
                <ChevronDown className="h-3 w-3 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-56 bg-popover/95 backdrop-blur-xl"
            >
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuItem className="cursor-pointer">
                <UserCircle className="mr-2 h-4 w-4" />
                Sign In
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <CreditCard className="mr-2 h-4 w-4" />
                Register
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer">
                <MapPin className="mr-2 h-4 w-4" />
                My Bookings
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <Gift className="mr-2 h-4 w-4" />
                Rewards
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            size="sm"
            onClick={() => navigate("/signin")}
            className="hidden sm:inline-flex bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all shadow-lg hover:shadow-xl"
          >
            Join Now
          </Button>

          {/* Mobile Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-64 bg-popover/95 backdrop-blur-xl"
            >
              <DropdownMenuLabel className="text-primary">
                Menu
              </DropdownMenuLabel>
              <DropdownMenuItem className="cursor-pointer">
                <Hotel className="mr-2 h-4 w-4" />
                Stays
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <Plane className="mr-2 h-4 w-4" />
                Flights
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <Car className="mr-2 h-4 w-4" />
                Car Rentals
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <Ticket className="mr-2 h-4 w-4" />
                Attractions
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                Sign In
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <CreditCard className="mr-2 h-4 w-4" />
                Register
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Header;
