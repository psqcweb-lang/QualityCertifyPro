import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useEffect, useState } from "react";
import type { CarouselSlide } from "@shared/schema";

export default function Hero() {
  const { data: slides = [], isLoading } = useQuery<CarouselSlide[]>({
    queryKey: ["/api/carousel-slides"],
  });

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true },
    [Autoplay({ delay: 5000, stopOnInteraction: false })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollTo = useCallback(
    (index: number) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi]
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", onSelect);
    onSelect();

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  if (isLoading || slides.length === 0) {
    return (
      <section className="relative min-h-[70vh] flex items-center bg-muted">
        <div className="container mx-auto px-6 py-20">
          <div className="max-w-3xl">
            <div className="h-12 bg-muted-foreground/10 rounded mb-6 animate-pulse" />
            <div className="h-6 bg-muted-foreground/10 rounded mb-8 animate-pulse" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-[70vh] overflow-hidden">
      <div className="embla" ref={emblaRef}>
        <div className="embla__container flex">
          {slides.map((slide) => (
            <div key={slide.id} className="embla__slide flex-[0_0_100%] relative min-h-[70vh]">
              <div
                className="absolute inset-0 z-0"
                style={{
                  backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${slide.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              
              <div className="container mx-auto px-6 py-20 relative z-10 flex items-center min-h-[70vh]">
                <div className="max-w-3xl">
                  <h1 
                    className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight"
                    data-testid={`text-carousel-title-${slide.id}`}
                  >
                    {slide.title}
                  </h1>
                  <p 
                    className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed"
                    data-testid={`text-carousel-subtitle-${slide.id}`}
                  >
                    {slide.subtitle}
                  </p>
                  
                  <div className="flex flex-wrap gap-4 mb-12">
                    <Button
                      size="lg"
                      variant="default"
                      className="gap-2"
                      data-testid="button-get-certified"
                    >
                      Get Certified
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="bg-background/10 backdrop-blur-sm border-white/20 text-white hover:bg-background/20"
                      data-testid="button-learn-more"
                    >
                      Learn More
                    </Button>
                  </div>

                  <div className="flex flex-wrap gap-6 text-white">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      <span className="text-sm" data-testid="text-stat-clients">500+ Certified Clients</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      <span className="text-sm" data-testid="text-stat-years">15+ Years Experience</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      <span className="text-sm" data-testid="text-stat-success">98% Success Rate</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {slides.length > 1 && (
        <>
          <Button
            size="icon"
            variant="outline"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-background/10 backdrop-blur-sm border-white/20 text-white hover:bg-background/20"
            onClick={scrollPrev}
            data-testid="button-carousel-prev"
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>

          <Button
            size="icon"
            variant="outline"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-background/10 backdrop-blur-sm border-white/20 text-white hover:bg-background/20"
            onClick={scrollNext}
            data-testid="button-carousel-next"
          >
            <ChevronRight className="h-6 w-6" />
          </Button>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === selectedIndex
                    ? "bg-white w-8"
                    : "bg-white/50 hover:bg-white/75"
                }`}
                onClick={() => scrollTo(index)}
                data-testid={`button-carousel-dot-${index}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
