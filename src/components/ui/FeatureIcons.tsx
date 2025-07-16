import React from "react";
import { motion } from "framer-motion";
import { BarChart3, CalendarClock, Users, ShieldIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
interface FeatureIconProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}
const FeatureIcon: React.FC<FeatureIconProps> = ({
  icon,
  title,
  description,
  index
}) => {
  return <motion.div initial={{
    opacity: 0,
    y: 50,
    scale: 0.8
  }} whileInView={{
    opacity: 1,
    y: 0,
    scale: 1
  }} transition={{
    duration: 0.6,
    delay: index * 0.1,
    ease: "easeOut"
  }} whileHover={{
    scale: 1.05,
    y: -10,
    transition: {
      type: "spring",
      stiffness: 300
    }
  }} viewport={{
    once: true
  }}>
      <Card className="overflow-hidden transition-all duration-500 border border-white/20 bg-white/5 backdrop-blur-xl shadow-2xl hover:shadow-3xl h-full group">
        <CardContent className="flex flex-col items-center p-8 text-center relative overflow-hidden">
          <motion.div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" initial={false} />
          
          <motion.div className="mb-6 rounded-full bg-gradient-to-br from-blue-500/30 via-purple-500/30 to-pink-500/30 p-4 text-blue-100 relative z-10 backdrop-blur-sm" whileHover={{
          rotate: 360,
          scale: 1.1,
          boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)"
        }} transition={{
          duration: 0.6
        }}>
            {icon}
          </motion.div>
          
          <motion.h3 initial={{
          opacity: 0,
          y: 10
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.4,
          delay: index * 0.1 + 0.2
        }} className="mb-3 text-xl font-bold relative z-10 text-gray-950">
            {title}
          </motion.h3>
          
          <motion.p initial={{
          opacity: 0,
          y: 10
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.4,
          delay: index * 0.1 + 0.3
        }} className="text-sm leading-relaxed relative z-10 text-zinc-950">
            {description}
          </motion.p>
          
          <motion.div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 w-0 group-hover:w-full transition-all duration-500" initial={false} />
        </CardContent>
      </Card>
    </motion.div>;
};
const FeatureIcons: React.FC = () => {
  const features = [{
    icon: <CalendarClock size={28} />,
    title: "Gestion des Tâches",
    description: "Planifiez et suivez vos tâches efficacement avec des outils intuitifs"
  }, {
    icon: <BarChart3 size={28} />,
    title: "Suivi des Honoraires",
    description: "Visualisez vos revenus en temps réel avec des graphiques détaillés"
  }, {
    icon: <ShieldIcon size={28} />,
    title: "Sécurité Avancée",
    description: "Vos données sont protégées par un chiffrement de niveau militaire"
  }, {
    icon: <Users size={28} />,
    title: "Collaboration d'Équipe",
    description: "Travaillez ensemble sans effort avec des outils collaboratifs"
  }];
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };
  return <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto px-4 w-full" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{
    once: true
  }}>
      {features.map((feature, index) => <FeatureIcon key={index} icon={feature.icon} title={feature.title} description={feature.description} index={index} />)}
    </motion.div>;
};
export default FeatureIcons;