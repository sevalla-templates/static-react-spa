
import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Logo from "@/components/ui/Logo";
import { ChevronRight, Sparkles, Zap, ArrowRight } from "lucide-react";
import ImageCarousel from "@/components/ui/ImageCarousel";

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const navigate = useNavigate();
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (carouselRef.current) {
      gsap.fromTo(
        carouselRef.current,
        { opacity: 0, scale: 0.9, y: 50 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: carouselRef.current,
            start: "top 90%",
          }
        }
      );
    }
  }, []);

  return (
    <motion.section 
      className="relative z-10 flex-1 flex flex-col justify-center items-center pt-4 sm:pt-6 md:pt-10 pb-8 sm:pb-12 md:pb-20 px-3 sm:px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ 
        staggerChildren: 0.3,
        delayChildren: 0.2,
        duration: 0.8 
      }}
    >
      <div className="container mx-auto text-center max-w-7xl">
        {/* Logo avec animation flottante */}
        <motion.div 
          className="mb-4 sm:mb-6 md:mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
        >
          <motion.div 
            animate={{ y: [-10, 10, -10] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Logo size="lg" variant="dark" />
          </motion.div>
        </motion.div>
        
        {/* Titre principal avec gradient - amélioré pour mobile */}
        <motion.h1 
          className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-3 sm:mb-4 md:mb-8 max-w-6xl mx-auto leading-tight px-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="bg-gradient-to-r from-gray-900 via-gray-700 to-gray-800 bg-clip-text text-transparent block">
            Gestion de Rapport de
          </span>
          <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent block mt-1 sm:mt-2">
            Tâche et Honoraire
          </span>
        </motion.h1>
        
        {/* Sous-titre - optimisé pour mobile */}
        <motion.p 
          className="text-sm sm:text-base md:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto mb-4 sm:mb-6 md:mb-8 leading-relaxed font-light px-3 sm:px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          La solution complète pour gérer efficacement vos tâches et suivre vos honoraires professionnels
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent font-semibold block sm:inline"> en temps réel</span>
        </motion.p>
        
        {/* Badges de valeur - responsive amélioré */}
        <motion.div 
          className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 mb-6 sm:mb-8 md:mb-16 px-3"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {["Sécurisé", "Intuitif", "Professionnel"].map((badge, index) => (
            <motion.div
              key={badge}
              className="px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-white/80 backdrop-blur-sm rounded-full border border-gray-200 shadow-sm text-xs sm:text-sm md:text-base"
              whileHover={{ scale: 1.05, y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span className="text-gray-700 font-medium">{badge}</span>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Carousel d'images - responsive amélioré */}
        <motion.div 
          ref={carouselRef}
          className="mb-8 sm:mb-12 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <ImageCarousel />
        </motion.div>
        
        {/* Boutons d'action - stack vertical sur mobile */}
        <motion.div 
          className="flex flex-col gap-3 sm:gap-4 md:flex-row md:justify-center md:gap-6 mb-6 sm:mb-8 md:mb-12 px-3 sm:px-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-full md:w-auto"
          >
            <Button 
              onClick={() => navigate("/auth/signup")} 
              className="group w-full md:w-auto px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 h-auto text-base sm:text-lg md:text-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700 text-white border-0 transition-all duration-500 rounded-xl md:rounded-2xl shadow-2xl hover:shadow-3xl relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
              <Sparkles className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 group-hover:rotate-12 transition-transform duration-300" />
              Commencer gratuitement
              <ArrowRight className="ml-2 sm:ml-3 h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </motion.div>
          
          <motion.div
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-full md:w-auto"
          >
            <Button 
              onClick={() => navigate("/auth/login")} 
              variant="outline" 
              className="group w-full md:w-auto px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 h-auto text-base sm:text-lg md:text-xl rounded-xl md:rounded-2xl bg-white/90 backdrop-blur-md text-gray-700 hover:bg-gray-50 border-2 border-gray-200 hover:border-gray-300 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <Zap className="mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 group-hover:text-indigo-600 transition-colors duration-300" />
              Se connecter
              <ChevronRight className="ml-2 sm:ml-3 h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </motion.div>
        </motion.div>

        {/* Indicateurs de confiance - responsive amélioré */}
        <motion.div 
          className="text-center text-gray-500 px-3 sm:px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <p className="text-xs sm:text-sm font-medium mb-2">Fait confiance par des professionnels</p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-4 md:gap-8 opacity-60 text-xs">
            <div>✓ Sécurité avancée</div>
            <div>✓ Support 24/7</div>
            <div>✓ Données protégées</div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default HeroSection;
