import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Quote } from "lucide-react";
import maleAvatar from "@assets/generated_images/Testimonial_avatar_male_617b64c5.png";
import femaleAvatar from "@assets/generated_images/Testimonial_avatar_female_de5ac97c.png";

const testimonials = [
  {
    id: "1",
    name: "Michael Chen",
    role: "Quality Manager, TechCorp Industries",
    content: "PS Quality Certifications guided us through the entire ISO 9001 certification process. Their expertise and support were invaluable. Highly recommended!",
    avatar: maleAvatar,
  },
  {
    id: "2",
    name: "Sarah Johnson",
    role: "Operations Director, Global Manufacturing",
    content: "The training programs provided by PS Quality have transformed our quality management approach. Our team is now more confident and competent in handling audits.",
    avatar: femaleAvatar,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Success stories from businesses we've helped achieve certification excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="hover-elevate" data-testid={`card-testimonial-${testimonial.id}`}>
              <CardContent className="pt-6">
                <Quote className="h-8 w-8 text-primary mb-4" />
                <p className="text-foreground mb-6 leading-relaxed" data-testid={`text-testimonial-content-${testimonial.id}`}>
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold" data-testid={`text-testimonial-name-${testimonial.id}`}>{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground" data-testid={`text-testimonial-role-${testimonial.id}`}>{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
