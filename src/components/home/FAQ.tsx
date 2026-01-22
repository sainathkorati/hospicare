import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
        question: "How do I book an appointment?",
        answer: "You can book an appointment by searching for a doctor or hospital based on your location and specialty. Once you find a suitable provider, click on 'Book Appointment', choose a time slot, and confirm your booking.",
    },
    {
        question: "Is the service free for patients?",
        answer: "Yes, searching for doctors and booking appointments on Hospicare is completely free for patients. You only pay the consultation fee directly to the doctor or hospital.",
    },
    {
        question: "Can I cancel or reschedule my appointment?",
        answer: "Yes, you can manage your appointments from your patient dashboard. You can cancel or reschedule up to 2 hours before the scheduled time.",
    },
    {
        question: "How do I register my hospital?",
        answer: "Click on the 'Hospital Portal' link in the menu, select 'Register', and fill in your hospital details. Our team will verify your information and approve your profile within 24-48 hours.",
    },
    {
        question: "Are the doctors verified?",
        answer: "Yes, all doctors and hospitals listed on Hospicare undergo a strict verification process to ensure they are qualified and licensed to practice.",
    },
];

const FAQ = () => {
    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Find answers to common questions about our services.
                    </p>
                </div>

                <div className="max-w-3xl mx-auto">
                    <Accordion type="single" collapsible className="w-full">
                        {faqs.map((faq, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionTrigger className="text-left text-lg font-medium">
                                    {faq.question}
                                </AccordionTrigger>
                                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
