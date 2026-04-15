import * as Label from "@radix-ui/react-label";
import * as Select from "@radix-ui/react-select";
import { CheckIcon, ChevronDownCircleIcon } from "lucide-react";
import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";

interface VisaSummary {
  visaType: string;
  processingTime: string;
  processingFee: string;
}

interface ImportantNote {
  id: number;
  text: string;
}

// --- Data ---
const summaryData: VisaSummary = {
  visaType: "Tourist Visa (E-Visa)",
  processingTime: "10 to 12 working days (from the date of submission)",
  processingFee: "BDT 5,200",
};

const importantNotes: ImportantNote[] = [
  {
    id: 1,
    text: "It is advisable to refrain from booking flight tickets until the visa confirmation letter has been received.",
  },
  {
    id: 2,
    text: "GoZayaan cannot guarantee visa approval, as it depends solely on the embassy.",
  },
  {
    id: 3,
    text: "The applicant is advised to provide accurate documents and share only true information. Do not hide any information.",
  },
  {
    id: 4,
    text: "Visa processing times may vary and are determined by the embassy. GoZayaan has no authority over the visa application process.",
  },
  {
    id: 5,
    text: "It is your responsibility to follow visa terms and depart on time. Any overstay penalties are solely the applicant's responsibility.",
  },
  {
    id: 6,
    text: "The applicant's passport must have at least seven (7) months' validity before applying for a visa. The applicant is responsible for ensuring this.",
  },
  {
    id: 7,
    text: "GoZayaan cannot be held accountable for any issues arising from visa refusal or rejection.",
  },
  {
    id: 8,
    text: "Emergency modifications or cancellations may incur extra charges.",
  },
  {
    id: 9,
    text: "GoZayaan is not liable for losses or damages due to visa denials, travel plan changes, or unforeseen circumstances.",
  },
];

const availableCountries = [
  { value: "malaysia", label: "Malaysia" },
  { value: "thailand", label: "Thailand" },
  { value: "bangladesh", label: "Bangladesh" },
  { value: "singapore", label: "Singapore" },
];

const SelectItem = React.forwardRef<HTMLDivElement, Select.SelectItemProps>(
  ({ children, className, ...props }, forwardedRef) => {
    return (
      <Select.Item
        className="text-[13px] leading-none text-gray-700 rounded-[3px] flex items-center h-[25px] pr-[35px] pl-[25px] relative select-none data-[disabled]:text-gray-400 data-[disabled]:pointer-events-none data-[highlighted]:outline-none data-[highlighted]:bg-blue-100 data-[highlighted]:text-blue-900"
        {...props}
        ref={forwardedRef}
      >
        <Select.ItemText>{children}</Select.ItemText>
        <Select.ItemIndicator className="absolute left-0 w-[25px] inline-flex items-center justify-center">
          <CheckIcon />
        </Select.ItemIndicator>
      </Select.Item>
    );
  }
);
SelectItem.displayName = "SelectItem";

const VisaAssistancePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const destination = searchParams.get("destination");

  const [country, setCountry] = useState<string>(destination);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ name, phone, email, country });
    alert("Form submitted! Check console for details.");
  };

  return (
    <section className="min-h-screen bg-muted  ">
      <div className="relative w-full h-[450px] overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover filter "
          autoPlay
          muted
          loop
          src="/videos/Default.mp4"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center text-primary-foreground">
          <h1 className="text-5xl font-extrabold mb-3 drop-shadow-[0_0_10px_hsl(213_94%_50%_/_0.5)]">
            Find Your desired country
          </h1>
          <p className="text-xl font-light">
            Book visa's to your esired country easily
          </p>
        </div>
      </div>

      <div className="max-w-6xl my-10 mx-auto bg-white shadow-xl rounded-lg overflow-hidden">
        <header className="py-6 px-8 border-b border-yellow-200 flex flex-col sm:flex-row items-center justify-center sm:justify-between space-y-4 sm:space-y-0">
          <h1 className="text-xl font-bold text-gray-800">
            Select your desired country
          </h1>
          <div className="flex space-x-2 w-full sm:w-auto">
            {/* Radix Select for Country */}
            <Select.Root value={country} onValueChange={setCountry}>
              <Select.Trigger
                className="flex h-10 items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 w-full sm:w-48"
                aria-label="Country"
              >
                <Select.Value aria-label={country}>
                  {availableCountries.find((c) => c.value === country)?.label}
                </Select.Value>
                <Select.Icon className="text-gray-500">
                  <ChevronDownCircleIcon />
                </Select.Icon>
              </Select.Trigger>
              <Select.Portal>
                <Select.Content className="overflow-hidden bg-white rounded-md shadow-lg z-50">
                  <Select.Viewport className="p-1">
                    {availableCountries.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </Select.Viewport>
                  <Select.Arrow className="fill-white" />
                </Select.Content>
              </Select.Portal>
            </Select.Root>

            <button className="h-10 px-4 py-2 bg-blue-800 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors">
              Check
            </button>
          </div>
        </header>

        {/* Main*/}
        <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Summary</h2>
              <div className="text-gray-700 space-y-2">
                <p>
                  <strong>Visa Type:</strong> {summaryData.visaType}
                </p>
                <p>
                  <strong>Processing Time:</strong> {summaryData.processingTime}
                </p>
                <p>
                  <strong>GoZayaan Processing Fee:</strong>{" "}
                  <span className="text-red-600 font-semibold">
                    {summaryData.processingFee}
                  </span>
                </p>
              </div>

              <p className="mt-4 italic text-sm text-gray-600">
                You can visit our Experience Center for a free Visa consultation
                with our travel experts and get started on your application.
              </p>

              <div className="mt-4 p-4 border border-yellow-200 bg-yellow-50 rounded-md">
                <p className="font-semibold text-gray-800">
                  Check out the address below:
                </p>
                <address className="not-italic text-sm text-gray-700">
                  Sheltech Ayaan, House 58, Road 6 & 11, Block C, Level 2,
                  Banani, Dhaka.
                </address>
                <p className="text-sm text-gray-700 mt-2">
                  For online support, please contact our{" "}
                  <span className="font-bold text-blue-700">
                    24/7 hotline number:
                  </span>
                  <br />
                  <span className="font-mono">+88 09678 332211</span>
                </p>
                <a
                  href="#"
                  className="text-blue-600 hover:underline text-sm mt-1 inline-block"
                >
                  View location in Google Maps
                </a>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Important Notes
              </h2>
              <ul className="list-disc ml-5 text-gray-700 space-y-2 text-sm">
                {importantNotes.map((note) => (
                  <li key={note.id}>{note.text}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1 p-6 bg-blue-50 border-t-4 border-yellow-500 rounded-lg shadow-inner h-fit">
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              Request Visa Assistance
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              Please share your contact information. Our team will get in touch
              with you shortly.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Input */}
              <div>
                <Label.Root
                  htmlFor="name"
                  className="text-sm font-medium text-gray-700 block mb-1"
                >
                  Name
                </Label.Root>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  required
                  className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
              </div>

              {/* Phone Number Input (Complex layout) */}
              <div>
                <Label.Root
                  htmlFor="phone"
                  className="text-sm font-medium text-gray-700 block mb-1"
                >
                  Phone Number
                </Label.Root>
                <div className="flex space-x-2">
                  <span className="h-10 px-3 py-2 bg-gray-100 border border-gray-300 rounded-md text-sm flex items-center font-mono">
                    +880
                  </span>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="1XXX XXXXXX"
                    required
                    className="flex-1 h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                </div>
              </div>

              {/* Email Input */}
              <div>
                <Label.Root
                  htmlFor="email"
                  className="text-sm font-medium text-gray-700 block mb-1"
                >
                  Email Address
                </Label.Root>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="someone@example.com"
                  required
                  className="w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full h-10 bg-yellow-500 text-gray-800 font-bold rounded-md shadow-lg hover:bg-yellow-600 transition-colors mt-6"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisaAssistancePage;
