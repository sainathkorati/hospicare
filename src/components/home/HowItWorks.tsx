import { Search, UserCheck, Video, FileCheck } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Search Doctor",
    description: "Find the right specialist based on your needs and location.",
    step: "01",
  },
  {
    icon: UserCheck,
    title: "Check Profile",
    description: "Review doctor profiles, ratings, and available time slots.",
    step: "02",
  },
  {
    icon: Video,
    title: "Book Appointment",
    description: "Schedule in-person or video consultation at your convenience.",
    step: "03",
  },
  {
    icon: FileCheck,
    title: "Get Solution",
    description: "Receive expert care, prescriptions, and follow-up support.",
    step: "04",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            How Hospicare Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Book appointments with India's top doctors in 4 simple steps. Quick, easy, and secure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection line for desktop */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-primary opacity-20"
            style={{ width: 'calc(100% - 8rem)', marginLeft: '4rem' }}
          />

          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-center">
                <div className="mb-6 inline-flex h-24 w-24 items-center justify-center rounded-full bg-[image:var(--gradient-primary)] shadow-[var(--shadow-medium)] relative z-10">
                  <step.icon className="h-10 w-10 text-primary-foreground" />
                  <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-bold">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
