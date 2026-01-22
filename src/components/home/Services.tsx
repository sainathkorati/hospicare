import { Video, Calendar, Stethoscope, Heart, Brain, Activity } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Video,
    title: "Video Consultation",
    description: "Connect with doctors from the comfort of your home through secure video calls.",
  },
  {
    icon: Calendar,
    title: "Easy Appointment Booking",
    description: "Schedule appointments with specialists in just a few clicks, anytime, anywhere.",
  },
  {
    icon: Stethoscope,
    title: "General Medicine",
    description: "Get expert care for common health issues and routine check-ups.",
  },
  {
    icon: Heart,
    title: "Cardiology",
    description: "Specialized heart care from experienced cardiologists for all heart conditions.",
  },
  {
    icon: Brain,
    title: "Neurology",
    description: "Advanced neurological care for brain, spine, and nervous system disorders.",
  },
  {
    icon: Activity,
    title: "Health Monitoring",
    description: "Track your health metrics and receive personalized health recommendations.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comprehensive Healthcare Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From online consultations to specialized treatments - experience world-class healthcare delivered with care and expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="border-border hover:shadow-[var(--shadow-medium)] transition-all duration-300 hover:-translate-y-1 bg-[image:var(--gradient-card)]"
            >
              <CardContent className="p-6">
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-accent">
                  <service.icon className="h-7 w-7 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
