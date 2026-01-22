import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Star, Calendar, Clock, Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { BookAppointmentDialog } from "@/components/features/appointment/BookAppointmentDialog";
import { SearchSuggestions } from "@/components/features/search/SearchSuggestions";

export const allDoctors = [
  {
    name: "Dr. Priya Sharma",
    specialty: "Cardiologist",
    experience: "15 years",
    rating: 4.9,
    reviews: 850,
    location: "Mumbai, Maharashtra",
    availability: "Available Today",
    fee: "₹800",
    languages: ["Hindi", "English", "Marathi"],
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. Rajesh Kumar",
    specialty: "Neurologist",
    experience: "12 years",
    rating: 4.8,
    reviews: 620,
    location: "Bengaluru, Karnataka",
    availability: "Available Tomorrow",
    fee: "₹1000",
    languages: ["Hindi", "English", "Kannada"],
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. Anjali Patel",
    specialty: "Dermatologist",
    experience: "10 years",
    rating: 4.9,
    reviews: 720,
    location: "Delhi NCR",
    availability: "Available Today",
    fee: "₹700",
    languages: ["Hindi", "English", "Gujarati"],
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. Arjun Reddy",
    specialty: "Orthopedic Surgeon",
    experience: "18 years",
    rating: 4.7,
    reviews: 540,
    location: "Hyderabad, Telangana",
    availability: "Available in 2 days",
    fee: "₹900",
    languages: ["Hindi", "English", "Telugu"],
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. Meera Iyer",
    specialty: "Gynecologist",
    experience: "14 years",
    rating: 4.8,
    reviews: 680,
    location: "Chennai, Tamil Nadu",
    availability: "Available Today",
    fee: "₹750",
    languages: ["English", "Tamil", "Hindi"],
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. Vikram Singh",
    specialty: "Pediatrician",
    experience: "11 years",
    rating: 4.9,
    reviews: 920,
    location: "Pune, Maharashtra",
    availability: "Available Today",
    fee: "₹600",
    languages: ["Hindi", "English", "Marathi"],
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. Sanjay Mehta",
    specialty: "Gastroenterologist",
    experience: "16 years",
    rating: 4.7,
    reviews: 450,
    location: "Ahmedabad, Gujarat",
    availability: "Available Tomorrow",
    fee: "₹850",
    languages: ["Hindi", "English", "Gujarati"],
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. Kavita Desai",
    specialty: "Psychiatrist",
    experience: "13 years",
    rating: 4.8,
    reviews: 590,
    location: "Mumbai, Maharashtra",
    availability: "Available Today",
    fee: "₹1200",
    languages: ["Hindi", "English", "Marathi"],
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. Rohan Gupta",
    specialty: "Oncologist",
    experience: "20 years",
    rating: 4.9,
    reviews: 310,
    location: "Delhi NCR",
    availability: "Available Tomorrow",
    fee: "₹1500",
    languages: ["Hindi", "English"],
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. Aisha Khan",
    specialty: "Dentist",
    experience: "8 years",
    rating: 4.6,
    reviews: 420,
    location: "Hyderabad, Telangana",
    availability: "Available Today",
    fee: "₹500",
    languages: ["Hindi", "English", "Urdu"],
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. Suresh Nair",
    specialty: "ENT Specialist",
    experience: "14 years",
    rating: 4.7,
    reviews: 550,
    location: "Kochi, Kerala",
    availability: "Available Today",
    fee: "₹700",
    languages: ["English", "Malayalam"],
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. Neha Verma",
    specialty: "Ophthalmologist",
    experience: "10 years",
    rating: 4.8,
    reviews: 600,
    location: "Jaipur, Rajasthan",
    availability: "Available Tomorrow",
    fee: "₹600",
    languages: ["Hindi", "English"],
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
  },
  {
    name: "Dr. Amit Shah",
    specialty: "Pulmonologist",
    experience: "17 years",
    rating: 4.9,
    reviews: 480,
    location: "Ahmedabad, Gujarat",
    availability: "Available Today",
    fee: "₹1100",
    languages: ["Hindi", "English", "Gujarati"],
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop",
  },
];

import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";

const Doctors = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [isBookDialogOpen, setIsBookDialogOpen] = useState(false);

  // Filter states
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [locationQuery, setLocationQuery] = useState(searchParams.get("location") || "");
  const [specialtyFilter, setSpecialtyFilter] = useState("all");
  const [experienceFilter, setExperienceFilter] = useState("all");
  const [availabilityFilter, setAvailabilityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("rating");

  // Generate suggestions
  const suggestions = Array.from(new Set([
    ...allDoctors.map(d => d.name),
    ...allDoctors.map(d => d.specialty),
    "Fever", "Cough", "Headache", "Stomach Pain" // Add some symptoms
  ]));

  // Filtered doctors
  const filteredDoctors = allDoctors.filter((doctor) => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = doctor.location.toLowerCase().includes(locationQuery.toLowerCase());
    const matchesSpecialty = specialtyFilter === "all" || doctor.specialty.toLowerCase().includes(specialtyFilter.toLowerCase());
    const matchesExperience = experienceFilter === "all" ||
      (experienceFilter === "5" && parseInt(doctor.experience) >= 5) ||
      (experienceFilter === "10" && parseInt(doctor.experience) >= 10) ||
      (experienceFilter === "15" && parseInt(doctor.experience) >= 15);
    const matchesAvailability = availabilityFilter === "all" ||
      (availabilityFilter === "today" && doctor.availability.includes("Today")) ||
      (availabilityFilter === "tomorrow" && doctor.availability.includes("Tomorrow"));

    return matchesSearch && matchesLocation && matchesSpecialty && matchesExperience && matchesAvailability;
  }).sort((a, b) => {
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "reviews") return b.reviews - a.reviews;
    if (sortBy === "experience") return parseInt(b.experience) - parseInt(a.experience);
    if (sortBy === "fee-low") return parseInt(a.fee.replace(/\D/g, '')) - parseInt(b.fee.replace(/\D/g, ''));
    if (sortBy === "fee-high") return parseInt(b.fee.replace(/\D/g, '')) - parseInt(a.fee.replace(/\D/g, ''));
    return 0;
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleBookAppointment = (doctor: any) => {
    setSelectedDoctor(doctor);
    setIsBookDialogOpen(true);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const params = new URLSearchParams(searchParams.toString());
    if (query) params.set("q", query);
    else params.delete("q");
    setSearchParams(params);
  };

  const handleLocationSearch = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (locationQuery) params.set("location", locationQuery);
    else params.delete("location");
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/10 via-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 border-primary/20 text-primary bg-primary/5 px-4 py-1">
              Trusted by 10,000+ Patients
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-foreground">
              Find Your <span className="text-primary">Perfect Doctor</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Book appointments with top-rated doctors in your city. Verified reviews, transparent pricing, and instant confirmation.
            </p>

            {/* Search Bar */}
            <Card className="shadow-xl border-border/50 bg-background/80 backdrop-blur-sm">
              <CardContent className="p-4">
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="flex-1 relative group">
                    <SearchSuggestions
                      placeholder="Search doctor, specialty, or condition..."
                      onSearch={handleSearch}
                      suggestions={suggestions}
                    />
                  </div>
                  <div className="flex-1 relative group">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input
                      placeholder="City or location"
                      className="pl-10 h-12 border-muted bg-background focus-visible:ring-primary/20"
                      value={locationQuery}
                      onChange={(e) => setLocationQuery(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleLocationSearch()}
                    />
                  </div>
                  <Button size="lg" onClick={handleLocationSearch} className="h-12 px-8 text-base shadow-lg hover:shadow-primary/25 transition-all">
                    Search
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="sticky top-16 z-40 py-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 justify-between">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Filter className="h-4 w-4" />
              <span className="text-sm font-medium">Filters:</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 flex-1">
              <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
                <SelectTrigger className="w-[160px] h-9 text-sm">
                  <SelectValue placeholder="Specialty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specialties</SelectItem>
                  <SelectItem value="cardiology">Cardiology</SelectItem>
                  <SelectItem value="dermatology">Dermatology</SelectItem>
                  <SelectItem value="neurology">Neurology</SelectItem>
                  <SelectItem value="orthopedic">Orthopedic</SelectItem>
                  <SelectItem value="pediatric">Pediatric</SelectItem>
                  <SelectItem value="oncologist">Oncology</SelectItem>
                  <SelectItem value="dentist">Dentistry</SelectItem>
                  <SelectItem value="ent specialist">ENT</SelectItem>
                  <SelectItem value="ophthalmologist">Ophthalmology</SelectItem>
                  <SelectItem value="pulmonologist">Pulmonology</SelectItem>
                </SelectContent>
              </Select>

              <Select value={experienceFilter} onValueChange={setExperienceFilter}>
                <SelectTrigger className="w-[150px] h-9 text-sm">
                  <SelectValue placeholder="Experience" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Experience</SelectItem>
                  <SelectItem value="5">5+ years</SelectItem>
                  <SelectItem value="10">10+ years</SelectItem>
                  <SelectItem value="15">15+ years</SelectItem>
                </SelectContent>
              </Select>

              <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                <SelectTrigger className="w-[150px] h-9 text-sm">
                  <SelectValue placeholder="Availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Time</SelectItem>
                  <SelectItem value="today">Available Today</SelectItem>
                  <SelectItem value="tomorrow">Available Tomorrow</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                </SelectContent>
              </Select>

              <div className="ml-auto flex items-center gap-2">
                <span className="text-sm text-muted-foreground hidden lg:inline-block">Sort by:</span>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[160px] h-9 text-sm border-dashed">
                    <SelectValue placeholder="Sort By" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rating">Highest Rating</SelectItem>
                    <SelectItem value="experience">Most Experienced</SelectItem>
                    <SelectItem value="reviews">Most Reviewed</SelectItem>
                    <SelectItem value="fee-low">Fee: Low to High</SelectItem>
                    <SelectItem value="fee-high">Fee: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <p className="text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredDoctors.length}</span> doctors
            </p>
          </div>

          {filteredDoctors.length === 0 ? (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-muted-foreground">No doctors found matching your criteria.</h3>
              <Button variant="link" onClick={() => {
                setSearchQuery("");
                setLocationQuery("");
                setSpecialtyFilter("all");
                setExperienceFilter("all");
                setAvailabilityFilter("all");
              }}>Clear all filters</Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredDoctors.map((doctor, index) => (
                <Card key={index} className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50 bg-card">
                  <CardContent className="p-0">
                    <div className="relative h-56 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <Badge className="absolute top-3 right-3 z-20 bg-white/90 text-foreground backdrop-blur-sm shadow-sm hover:bg-white">
                        {doctor.availability}
                      </Badge>
                      <div className="absolute bottom-3 left-3 z-20 text-white">
                        <p className="font-medium text-white/90 text-sm">{doctor.specialty}</p>
                        <h3 className="text-lg font-bold leading-tight">
                          {doctor.name}
                        </h3>
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-1.5 bg-secondary/10 px-2.5 py-1 rounded-full">
                          <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                          <span className="font-bold text-sm text-foreground">{doctor.rating}</span>
                          <span className="text-xs text-muted-foreground">({doctor.reviews})</span>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-primary">{doctor.fee}</p>
                        </div>
                      </div>

                      <div className="space-y-2.5 mb-5">
                        <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4 text-primary/70" />
                          <span>{doctor.experience} Experience</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 text-primary/70" />
                          <span className="line-clamp-1">{doctor.location}</span>
                        </div>
                        <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                          <div className="h-4 w-4 flex items-center justify-center">
                            <span className="text-xs font-bold text-primary/70">Aa</span>
                          </div>
                          <span className="line-clamp-1">{doctor.languages.slice(0, 3).join(", ")}</span>
                        </div>
                      </div>

                      <Button
                        className="w-full font-semibold shadow-sm group-hover:shadow-md transition-all"
                        size="lg"
                        onClick={() => handleBookAppointment(doctor)}
                      >
                        <Calendar className="h-4 w-4 mr-2" />
                        Book Appointment
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
      <BookAppointmentDialog
        open={isBookDialogOpen}
        onOpenChange={setIsBookDialogOpen}
        doctor={selectedDoctor}
      />
    </div>
  );
};

export default Doctors;
