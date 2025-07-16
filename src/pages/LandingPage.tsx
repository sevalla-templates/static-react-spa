
import React from "react";
import { motion } from "framer-motion";
import NavigationHeader from "@/components/landing/NavigationHeader";
import BackgroundEffects from "@/components/landing/BackgroundEffects";
import HeroSection from "@/components/landing/HeroSection";
import KeyBenefitsSection from "@/components/landing/KeyBenefitsSection";
import VideoSection from "@/components/landing/VideoSection";
import FeaturesSection from "@/components/landing/FeaturesSection";

const LandingPage = () => {
  return (
    <div className="min-h-screen w-full flex flex-col bg-gradient-to-br from-white via-gray-50 to-white relative overflow-hidden">
      <BackgroundEffects />
      
      <NavigationHeader />
      
      <HeroSection />
      
      <KeyBenefitsSection />
      
      <VideoSection />
      
      <FeaturesSection />
      
      {/* Footer moderne */}
      <motion.footer 
        className="relative z-10 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-8 sm:py-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-12">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                GRTH
              </h3>
              <p className="text-gray-300 leading-relaxed max-w-md text-sm sm:text-base">
                La solution complète pour la gestion de vos tâches et honoraires professionnels. 
                Simplifiez votre quotidien avec nos outils modernes et intuitifs.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-white text-sm sm:text-base">Fonctionnalités</h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li className="hover:text-white transition-colors cursor-pointer">Gestion des tâches</li>
                <li className="hover:text-white transition-colors cursor-pointer">Suivi des honoraires</li>
                <li className="hover:text-white transition-colors cursor-pointer">Rapports détaillés</li>
                <li className="hover:text-white transition-colors cursor-pointer">Collaboration</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-white text-sm sm:text-base">Support</h4>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li className="hover:text-white transition-colors cursor-pointer">Documentation</li>
                <li className="hover:text-white transition-colors cursor-pointer">Aide en ligne</li>
                <li className="hover:text-white transition-colors cursor-pointer">Contact</li>
                <li className="hover:text-white transition-colors cursor-pointer">FAQ</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center">
            <motion.div 
              className="text-gray-400 text-xs sm:text-sm mb-3 md:mb-0 text-center md:text-left"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 0.8 }}
            >
              © 2025 andriatsitoelardo@gmail.com. Tous droits réservés.
            </motion.div>
            
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-400">
              <span className="hover:text-white transition-colors cursor-pointer">Confidentialité</span>
              <span className="hover:text-white transition-colors cursor-pointer">Conditions</span>
              <span className="hover:text-white transition-colors cursor-pointer">Cookies</span>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default LandingPage;
