import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Sarah Johnson",
        role: "Patient",
        content: "Hospicare made it so easy to find a specialist near me. The booking process was seamless, and I got an appointment the same day!",
        rating: 5,
    },
    {
        name: "Dr. Rajesh Kumar",
        role: "Cardiologist",
        content: "As a doctor, this platform helps me manage my appointments efficiently. The interface is intuitive and very user-friendly.",
        rating: 5,
    },
    {
        name: "Priya Patel",
        role: "Patient",
        content: "I love the video consultation feature. It saved me a trip to the clinic for a follow-up. Highly recommended!",
        rating: 4,
    },
];

const Testimonials = () => {
    return (
        <section className="py-20 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                        What Our Users Say
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Trusted by thousands of patients and healthcare professionals across India.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <Card key={index} className="border-none shadow-md hover:shadow-lg transition-all duration-300">
                            <CardContent className="p-8">
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-5 w-5 ${i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                                                }`}
                                        />
                                    ))}
                                </div>
                                <p className="text-muted-foreground mb-6 italic">"{testimonial.content}"</p>
                                <div>
                                    <p className="font-bold text-lg text-foreground">{testimonial.name}</p>
                                    <p className="text-sm text-primary font-medium">{testimonial.role}</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
