
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ArrowRight, Play, Star } from "lucide-react";

const VideoSection = () => {
  const navigate = useNavigate();

  return (
    <div className="py-12 sm:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent px-4">
            Découvrez GRTH en action
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Une plateforme conçue pour simplifier votre gestion administrative et booster votre productivité
          </p>
        </motion.div>

        <motion.div 
          className="max-w-6xl mx-auto"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <AspectRatio ratio={16/9} className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-200 shadow-2xl">
            <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
              {/* Image de fond avec overlay */}
              <div className="absolute inset-0">
                <img 
                  src="/lovable-uploads/istockphoto-1215647238-1024x1024.jpg" 
                  alt="GRTH Interface" 
                  className="w-full h-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/90 via-purple-900/90 to-pink-900/90" />
              </div>

              {/* Contenu */}
              <div className="text-center relative z-10 p-6 sm:p-12">
                {/* Bouton Play */}
                <motion.div
                  className="mx-auto mb-6 sm:mb-8 w-16 h-16 sm:w-24 sm:h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 cursor-pointer group"
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate("/auth/signup")}
                >
                  <Play className="text-white ml-1" size={24} />
                </motion.div>

                <motion.h3 
                  className="text-xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  Interface moderne et intuitive
                </motion.h3>

                <motion.p 
                  className="text-white/90 mb-6 sm:mb-8 text-sm sm:text-lg leading-relaxed max-w-2xl mx-auto px-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  Gérez vos tâches, suivez vos honoraires et générez des rapports professionnels en quelques clics
                </motion.p>

                {/* Étoiles et témoignage */}
                <motion.div 
                  className="flex justify-center mb-6 sm:mb-8 items-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current" size={16} />
                  ))}
                  <span className="text-white/90 ml-2 text-xs sm:text-sm">"Exceptionnellement efficace"</span>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <Button 
                    onClick={() => navigate("/auth/signup")} 
                    className="bg-white text-gray-900 hover:bg-gray-100 px-4 sm:px-8 py-3 sm:py-4 text-sm sm:text-lg font-semibold shadow-lg hover:shadow-xl rounded-xl"
                  >
                    Essayer maintenant
                    <ArrowRight className="ml-2" size={16} />
                  </Button>
                </motion.div>
              </div>

              {/* Particules décoratives */}
              <motion.div
                className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/30 rounded-full"
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div
                className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-white/20 rounded-full"
                animate={{
                  y: [0, 15, 0],
                  opacity: [0.2, 0.6, 0.2],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              />
            </div>
          </AspectRatio>
        </motion.div>
      </div>
    </div>
  );
};

export default VideoSection;
