
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

interface ImageSlideProps {
  imageSrc: string;
  title: string;
  description: string;
  index: number;
}

const ImageSlide: React.FC<ImageSlideProps> = ({ imageSrc, title, description, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    whileHover={{ scale: 1.02 }}
  >
    <Card className="bg-white/5 border border-white/20 backdrop-blur-xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 group h-full">
      <CardContent className="p-0 relative overflow-hidden h-full">
        <motion.div 
          className="aspect-[4/3] relative overflow-hidden"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        >
          <img
            src={imageSrc}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <motion.div 
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
            initial={{ opacity: 0.7 }}
            whileHover={{ opacity: 0.9 }}
            transition={{ duration: 0.3 }}
          />
          
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            initial={false}
          />
        </motion.div>
        
        <motion.div 
          className="absolute bottom-0 left-0 right-0 p-2 sm:p-3 md:p-4 lg:p-6 text-white"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
        >
          <motion.h3 
            className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-bold mb-1 sm:mb-2 md:mb-3 bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {title}
          </motion.h3>
          <motion.p 
            className="text-xs sm:text-sm md:text-base text-blue-100 leading-relaxed"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 + 0.4 }}
          >
            {description}
          </motion.p>
        </motion.div>
        
        <motion.div
          className="absolute top-2 sm:top-3 md:top-4 right-2 sm:right-3 md:right-4 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-0 group-hover:opacity-100"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </CardContent>
    </Card>
  </motion.div>
);

const ImageCarousel: React.FC = () => {
  const isMobile = useIsMobile();
  const intervalRef = useRef<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [api, setApi] = useState<any>(null);

  const slides: Omit<ImageSlideProps, 'index'>[] = [
    {
      imageSrc: "/lovable-uploads/istockphoto-1215647238-1024x1024.jpg",
      title: "Gestion de tâches efficace",
      description: "Organisez et suivez vos tâches professionnelles en temps réel avec une interface moderne"
    },
    {
      imageSrc: "/lovable-uploads/istockphoto-1412784813-1024x1024.jpg",
      title: "Suivi des honoraires",
      description: "Visualisez et gérez facilement vos revenus professionnels avec des rapports détaillés"
    },
    {
      imageSrc: "/lovable-uploads/istockphoto-1881785432-1024x1024.jpg",
      title: "Rapports détaillés",
      description: "Générez des rapports complets pour une meilleure gestion et analyse de performance"
    }
  ];

  // Handle slide change events from the API
  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCurrentSlide(api.selectedScrollSnap());
    };

    setCurrentSlide(api.selectedScrollSnap());
    api.on('select', onSelect);

    return () => {
      api.off('select', onSelect);
    };
  }, [api]);

  // Auto-rotation logic
  useEffect(() => {
    if (api) {
      intervalRef.current = window.setInterval(() => {
        api.scrollNext();
      }, 5000);
    }
    
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [api]);
  
  const handleSlideChange = (index: number) => {
    if (api) {
      api.scrollTo(index);
    }
  };

  return (
    <motion.div 
      className="w-full max-w-7xl mx-auto my-4 sm:my-6 md:my-8 lg:my-16 px-2 sm:px-3 md:px-4"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <Carousel
        setApi={setApi}
        className="relative"
        opts={{
          align: "start",
          loop: true,
        }}
      >
        <CarouselContent className="-ml-1 sm:-ml-2 md:-ml-4">
          {slides.map((slide, index) => (
            <CarouselItem key={index} className={`pl-1 sm:pl-2 md:pl-4 ${isMobile ? "basis-full" : "basis-1/2 lg:basis-1/3"}`}>
              <div className="h-[250px] sm:h-[280px] md:h-[320px] lg:h-[350px] xl:h-[400px]">
                <ImageSlide {...slide} index={index} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        <div className="hidden sm:block">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <CarouselPrevious className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md text-white border-white/30 hover:bg-white/20 hover:border-white/50 shadow-lg w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" />
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <CarouselNext className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2 bg-white/10 backdrop-blur-md text-white border-white/30 hover:bg-white/20 hover:border-white/50 shadow-lg w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12" />
          </motion.div>
        </div>
        
        <motion.div 
          className="flex justify-center mt-3 sm:mt-4 md:mt-6 lg:mt-8 gap-2 sm:gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          {slides.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => handleSlideChange(index)}
              className={`h-2 w-2 sm:h-2.5 sm:w-2.5 md:h-3 md:w-3 rounded-full transition-all duration-300 ${
                currentSlide === index 
                  ? "bg-gradient-to-r from-blue-400 to-purple-400 shadow-lg scale-125" 
                  : "bg-white/30 hover:bg-white/60"
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={currentSlide === index}
            />
          ))}
        </motion.div>
      </Carousel>
    </motion.div>
  );
};

export default ImageCarousel;
