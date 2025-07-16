
import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle, Zap, Shield, TrendingUp, Clock, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

gsap.registerPlugin(ScrollTrigger);

const KeyBenefitsSection = () => {
  const benefitsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (benefitsRef.current) {
      gsap.fromTo(
        benefitsRef.current.children,
        { opacity: 0, y: 60, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: benefitsRef.current,
            start: "top 85%",
          }
        }
      );
    }
  }, []);

  const benefits = [
    { 
      title: "Interface Intuitive", 
      desc: "Design moderne et ergonomique pour une productivité maximale",
      icon: CheckCircle,
      color: "from-emerald-500 to-teal-600",
      bgColor: "bg-emerald-50"
    },
    { 
      title: "Performance Optimale", 
      desc: "Traitement rapide et synchronisation en temps réel",
      icon: Zap,
      color: "from-yellow-500 to-orange-600",
      bgColor: "bg-yellow-50"
    },
    { 
      title: "Sécurité Renforcée", 
      desc: "Chiffrement avancé et protection des données sensibles",
      icon: Shield,
      color: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-50"
    },
    { 
      title: "Analyse Avancée", 
      desc: "Tableaux de bord et rapports détaillés pour un suivi précis",
      icon: TrendingUp,
      color: "from-purple-500 to-pink-600",
      bgColor: "bg-purple-50"
    },
    { 
      title: "Gain de Temps", 
      desc: "Automatisation des tâches répétitives et workflow optimisé",
      icon: Clock,
      color: "from-rose-500 to-red-600",
      bgColor: "bg-rose-50"
    },
    { 
      title: "Collaboration", 
      desc: "Outils de travail en équipe et partage sécurisé",
      icon: Users,
      color: "from-cyan-500 to-blue-600",
      bgColor: "bg-cyan-50"
    }
  ];

  return (
    <div className="py-12 sm:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-8 sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent px-4">
            Pourquoi choisir GRTH ?
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
            Une solution complète pensée pour répondre aux besoins des professionnels modernes
          </p>
        </motion.div>

        <motion.div 
          ref={benefitsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 max-w-7xl mx-auto"
        >
          {benefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                rotateY: 5
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="h-full"
            >
              <Card className="bg-white/80 backdrop-blur-xl border border-gray-200/50 shadow-xl hover:shadow-2xl transition-all duration-500 h-full group overflow-hidden">
                <CardContent className="p-4 sm:p-8 text-center relative">
                  {/* Effet de fond au survol */}
                  <div className={`absolute inset-0 ${benefit.bgColor} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  
                  {/* Icône avec animation */}
                  <motion.div
                    className={`mx-auto mb-4 sm:mb-6 w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-r ${benefit.color} flex items-center justify-center shadow-lg relative z-10`}
                    whileHover={{ 
                      rotate: [0, -10, 10, -10, 0],
                      scale: 1.1
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    <benefit.icon className="text-white" size={24} />
                  </motion.div>
                  
                  <h3 className="text-lg sm:text-2xl font-bold text-gray-800 mb-2 sm:mb-4 relative z-10">
                    {benefit.title}
                  </h3>
                  
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed relative z-10">
                    {benefit.desc}
                  </p>
                  
                  {/* Ligne de progression en bas */}
                  <motion.div
                    className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${benefit.color} w-0 group-hover:w-full transition-all duration-500`}
                    initial={false}
                  />
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default KeyBenefitsSection;
