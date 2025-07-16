
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Mail, Lock, UserPlus, Check } from "lucide-react";
import { Label } from "@/components/ui/label";
import CircuitBackground from "@/components/ui/CircuitBackground";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { signUp, loading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setError(null);
      await signUp(email, password);
    } catch (err: any) {
      setError(err.message || "Une erreur est survenue.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-900 to-black relative overflow-hidden">
      {/* Circuit Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://1571a828-b10c-4f98-8ff6-92ca3997ca02.lovableproject.com/public/lovable-uploads/istockphoto-1412784813-1024x1024.jpg"
          alt="Illustration"
          className="object-cover w-full h-full opacity-80"
        />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-75"></div>
        <CircuitBackground />
      </div>

      <div className="w-full max-w-[1440px] min-h-screen flex relative z-10">
        <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-[#1e3a8a] via-[#0284c7] to-[#0ea5e9]">
          <img
            src="https://1571a828-b10c-4f98-8ff6-92ca3997ca02.lovableproject.com/public/lovable-uploads/istockphoto-1412784813-1024x1024.jpg"
            alt="Illustration"
            className="object-cover w-full h-full opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-transparent flex flex-col justify-center px-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">Rejoignez notre plateforme</h1>
            <p className="text-xl text-white/90 mb-8">Créez votre compte pour commencer à utiliser notre application de gestion de rapports et de tâches.</p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-500/30 p-2 rounded-full">
                  <Check size={20} className="text-white" />
                </div>
                <p className="text-white">Gestion de tâches simplifiée</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-blue-500/30 p-2 rounded-full">
                  <Check size={20} className="text-white" />
                </div>
                <p className="text-white">Génération de rapports automatisée</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-blue-500/30 p-2 rounded-full">
                  <Check size={20} className="text-white" />
                </div>
                <p className="text-white">Suivi des heures et des paiements</p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-8 lg:p-12 bg-gray-50 bg-opacity-95">
          <Card className="w-full max-w-[440px] bg-white shadow-lg border-0 z-10">
            <CardHeader className="pb-6">
              <div className="flex justify-center mb-6">
                <img
                  src="/lovable-uploads/5d8cfe87-db4f-4ce4-9314-6208a86089da.png"
                  alt="Logo"
                  className="w-20 h-20"
                />
              </div>
              <h2 className="text-3xl font-bold text-center text-gray-900">
                Créer un compte
              </h2>
              <p className="text-center text-gray-600 mt-3">
                Vous avez déjà un compte ?{" "}
                <Link
                  to="/auth/login"
                  className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
                >
                  Connectez-vous
                </Link>
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-base font-medium text-gray-700">
                    Adresse e-mail
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                    <Input
                      id="email"
                      type="email"
                      placeholder="exemple@domaine.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="pl-10 py-6 text-base border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-base font-medium text-gray-700">
                    Mot de passe
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Créer un mot de passe sécurisé"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="pl-10 py-6 text-base border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full py-6 text-base bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center"
                  disabled={loading}
                >
                  {loading ? (
                    "Inscription en cours..."
                  ) : (
                    <>
                      <UserPlus className="mr-2" size={18} /> S'inscrire
                    </>
                  )}
                </Button>

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    {error}
                  </div>
                )}

                <div className="border-t border-gray-200 pt-4">
                  <p className="text-sm text-gray-600 text-center">
                    En vous inscrivant, vous acceptez nos{" "}
                    <Link to="/terms" className="text-blue-600 hover:text-blue-800">
                      conditions d'utilisation
                    </Link>{" "}
                    et notre{" "}
                    <Link to="/privacy" className="text-blue-600 hover:text-blue-800">
                      politique de confidentialité
                    </Link>
                    .
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
