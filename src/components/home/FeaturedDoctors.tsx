import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Calendar } from "lucide-react";
import { BookAppointmentDialog } from "@/components/features/appointment/BookAppointmentDialog";
import { useState } from "react";
import { VerifiedBadge } from "@/components/common/VerifiedBadge";

const doctors = [
  {
    name: "Dr. Anita Desai",
    specialty: "Cardiologist",
    experience: "15 years",
    rating: 4.9,
    reviews: 234,
    location: "Mumbai, Maharashtra",
    avatar: "/doctors/dr-anita-desai.png",
  },
  {
    name: "Dr. Rahul Verma",
    specialty: "Neurologist",
    experience: "12 years",
    rating: 4.8,
    reviews: 189,
    location: "Bangalore, Karnataka",
    avatar: "/doctors/dr-rahul-verma.png",
  },
  {
    name: "Dr. Priya Singh",
    specialty: "General Physician",
    experience: "10 years",
    rating: 4.9,
    reviews: 312,
    location: "Delhi, NCR",
    avatar: "/doctors/dr-priya-singh.png",
  },
  {
    name: "Dr. Amit Patel",
    specialty: "Pediatrician",
    experience: "18 years",
    rating: 5.0,
    reviews: 278,
    location: "Ahmedabad, Gujarat",
    avatar: "/doctors/dr-amit-patel.png",
  },
];

const FeaturedDoctors = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [isBookDialogOpen, setIsBookDialogOpen] = useState(false);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleBookAppointment = (doctor: any) => {
    setSelectedDoctor(doctor);
    setIsBookDialogOpen(true);
  };

  return (
    <section id="doctors" className="py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-2">
            Expert Care
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight">
            Meet Our Top Doctors
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Connect with highly qualified specialists dedicated to providing you with exceptional medical care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor, index) => (
            <Card
              key={index}
              className="group border-border/50 bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              <CardContent className="p-0">
                <div className="relative h-64 overflow-hidden bg-muted">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <img
                    src={doctor.avatar}
                    alt={doctor.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-4 left-4 right-4 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <Button
                      variant="default"
                      className="w-full shadow-lg"
                      onClick={() => handleBookAppointment(doctor)}
                    >
                      Book Appointment
                    </Button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-4">
                    <p className="text-sm font-medium text-primary mb-1 uppercase tracking-wider">{doctor.specialty}</p>
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors flex items-center">
                      {doctor.name}
                      <VerifiedBadge />
                    </h3>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center text-amber-400">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="ml-1 font-bold text-foreground">{doctor.rating}</span>
                      </div>
                      <span className="text-muted-foreground text-sm">({doctor.reviews} reviews)</span>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-border/50">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="p-2 rounded-full bg-primary/5 text-primary">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <span className="font-medium">{doctor.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="p-2 rounded-full bg-primary/5 text-primary">
                        <Calendar className="h-4 w-4" />
                      </div>
                      <span className="font-medium">{doctor.experience} Experience</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button variant="outline" size="lg" className="px-8 border-primary/20 hover:bg-primary/5 hover:text-primary hover:border-primary/50 transition-all">
            View All Doctors
          </Button>
        </div>
      </div>
      <BookAppointmentDialog
        open={isBookDialogOpen}
        onOpenChange={setIsBookDialogOpen}
        doctor={selectedDoctor}
      />
    </section>
  );
};

export default FeaturedDoctors;
