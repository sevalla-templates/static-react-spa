
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Logo from "@/components/ui/Logo";
import { Sparkles } from "lucide-react";

const NavigationHeader = () => {
  const navigate = useNavigate();

  return (
    <motion.header 
      className="relative z-10 w-full py-2 sm:py-3 md:py-4 lg:py-6"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto flex justify-between items-center px-3 sm:px-4">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Logo size="md" variant="dark" />
        </motion.div>
        <div className="flex space-x-1.5 sm:space-x-2">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <Button 
              onClick={() => navigate("/auth/login")} 
              variant="ghost" 
              className="text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-all duration-300 text-xs sm:text-sm md:text-base px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 h-auto"
            >
              Se connecter
            </Button>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <Button 
              onClick={() => navigate("/auth/signup")}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 text-xs sm:text-sm md:text-base px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 h-auto"
            >
              <Sparkles className="mr-1 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
              S'inscrire
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default NavigationHeader;
