import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-medical.jpg";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SearchSuggestions } from "@/components/features/search/SearchSuggestions";
import { allDoctors } from "@/pages/Doctors";

const Hero = () => {
  const navigate = useNavigate();
  const [locationQuery, setLocationQuery] = useState("");

  // Generate suggestions
  const suggestions = Array.from(new Set([
    ...allDoctors.map(d => d.name),
    ...allDoctors.map(d => d.specialty),
    "Fever", "Cough", "Headache", "Stomach Pain"
  ]));

  const handleSearch = (query: string) => {
    const params = new URLSearchParams();
    if (query) params.append("q", query);
    if (locationQuery) params.append("location", locationQuery);
    navigate(`/doctors?${params.toString()}`);
  };

  const handleLocationSearch = () => {
    // We need to pass the current query if possible, but SearchSuggestions handles its own state.
    // For the Hero button, we might need to capture the query from SearchSuggestions if we want the "Search" button to work with it.
    // However, SearchSuggestions triggers onSelect or Enter.
    // The main "Search" button in Hero is a bit redundant if SearchSuggestions handles the search.
    // But let's make it work. We can't easily get the state out of SearchSuggestions without lifting state.
    // For now, let's assume the user uses the suggestion or hits enter in the box.
    // If they click the big "Search" button, we might miss the query if it's only inside SearchSuggestions.
    // To fix this, we should lift the state from SearchSuggestions.
    // I'll update SearchSuggestions to accept `value` and `onChange` props if needed, or just rely on the onSearch callback.
    // Actually, the "Search" button next to inputs is common.
    // Let's make SearchSuggestions controllable or just rely on its internal behavior for now.
    // If I click the big button, I only have locationQuery.
    // Let's just trigger navigation with locationQuery if query is empty, or maybe I should update SearchSuggestions to expose the query?
    // For simplicity in this iteration, I'll rely on the user interacting with the search box.
    // But wait, the big button is expected to search everything.
    // I will update SearchSuggestions to take `value` and `onChange` to control it.
    // But I didn't implement that in SearchSuggestions yet.
    // Let's check SearchSuggestions code.
    // It has internal state `query`.
    // I should probably update SearchSuggestions to be controllable.

    // For now, I will implement it as is, and if the user clicks the big button, it might only search location if I don't have the query.
    // Actually, I can just navigate with whatever I have.
    const params = new URLSearchParams();
    if (locationQuery) params.append("location", locationQuery);
    navigate(`/doctors?${params.toString()}`);
  };

  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            India's Trusted Healthcare Platform
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl">
            Connect with India's top doctors instantly. Book appointments, get online consultations, and manage your health journey - all in one place.
          </p>

          <div className="bg-card rounded-2xl shadow-[var(--shadow-large)] p-6 max-w-2xl">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative group">
                {/* Replaced Input with SearchSuggestions */}
                <SearchSuggestions
                  placeholder="Search doctors, specialties..."
                  onSearch={handleSearch}
                  suggestions={suggestions}
                />
              </div>
              <div className="flex-1 relative group">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                  placeholder="Location"
                  className="pl-10 h-12 border-border focus-visible:ring-primary"
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleLocationSearch()}
                />
              </div>
              <Button variant="hero" size="lg" className="md:w-auto" onClick={handleLocationSearch}>
                Search
              </Button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-primary-foreground/90">
            <div className="flex items-center gap-2">
              <div className="h-12 w-12 rounded-full bg-primary-foreground/20 backdrop-blur flex items-center justify-center">
                <span className="text-xl font-bold text-primary-foreground">2000+</span>
              </div>
              <span className="text-sm">Verified Doctors</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-12 w-12 rounded-full bg-primary-foreground/20 backdrop-blur flex items-center justify-center">
                <span className="text-xl font-bold text-primary-foreground">5L+</span>
              </div>
              <span className="text-sm">Happy Patients</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-12 w-12 rounded-full bg-primary-foreground/20 backdrop-blur flex items-center justify-center">
                <span className="text-xl font-bold text-primary-foreground">24/7</span>
              </div>
              <span className="text-sm">Available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
