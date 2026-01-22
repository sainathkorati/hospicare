import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Users, Award, Heart, Shield } from "lucide-react";

const stats = [
  { icon: Users, value: "2000+", label: "Expert Doctors" },
  { icon: Award, value: "5L+", label: "Happy Patients" },
  { icon: Heart, value: "50+", label: "Specialties" },
  { icon: Shield, value: "99.9%", label: "Success Rate" },
];

const values = [
  {
    icon: Heart,
    title: "Patient-Centric Care",
    description: "We put patients first in everything we do, ensuring personalized and compassionate healthcare for all.",
  },
  {
    icon: Shield,
    title: "Trust & Safety",
    description: "All our doctors are verified and certified, ensuring you receive the highest quality medical care.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We partner with India's best healthcare professionals to provide world-class medical services.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 bg-[image:var(--gradient-primary)]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About Hospicare
            </h1>
            <p className="text-xl text-white/90">
              India's most trusted digital healthcare platform, connecting millions of patients with the best doctors across the country.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[image:var(--gradient-accent)] mb-4">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Our Mission</h2>
            <p className="text-lg text-muted-foreground text-center mb-6">
              At Hospicare, we're on a mission to make quality healthcare accessible to every Indian. We believe that everyone deserves easy access to trusted medical professionals, regardless of their location.
            </p>
            <p className="text-lg text-muted-foreground text-center">
              Through our platform, we're breaking down barriers to healthcare by connecting patients with verified doctors, enabling online consultations, and making appointment booking seamless and instant.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-[image:var(--gradient-primary)] shadow-[var(--shadow-medium)] mb-6">
                  <value.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Story</h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                Hospicare was founded in 2020 with a simple yet powerful vision: to democratize healthcare access across India. Our founders, healthcare professionals and technology experts, recognized the challenges millions of Indians face in accessing quality medical care.
              </p>
              <p>
                Starting in Mumbai, we've grown to become one of India's leading healthcare platforms, serving patients across major cities including Delhi, Bengaluru, Hyderabad, Chennai, Pune, and many more.
              </p>
              <p>
                Today, we're proud to have facilitated over 5 lakh patient consultations, partnered with 2000+ verified doctors across 50+ specialties, and continue to expand our reach to make healthcare accessible to every corner of India.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
