
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { Label } from "@/components/ui/label";
import CircuitBackground from "@/components/ui/CircuitBackground";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const { signIn, loading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await signIn(email, password);
    } catch (err: any) {
      setError(err.message || "Échec de la connexion.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-900 to-black relative overflow-hidden">
      {/* Circuit Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://1571a828-b10c-4f98-8ff6-92ca3997ca02.lovableproject.com/public/lovable-uploads/istockphoto-1215647238-1024x1024.jpg"
          alt=""
          className="object-cover w-full h-full opacity-80"
        />
        <div className="absolute inset-0 bg-blue-900 bg-opacity-75"></div>
        <CircuitBackground />
      </div>

      <div className="w-full max-w-[1440px] min-h-screen flex relative z-10">
        <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-[#1e3a8a] via-[#0284c7] to-[#0ea5e9]">
          <img
            src="https://1571a828-b10c-4f98-8ff6-92ca3997ca02.lovableproject.com/public/lovable-uploads/istockphoto-1215647238-1024x1024.jpg"
            alt=""
            className="object-cover w-full h-full opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-transparent flex flex-col justify-center px-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">Bienvenue sur votre espace de gestion</h1>
            <p className="text-xl text-white/90 mb-8">Connectez-vous pour accéder à votre tableau de bord et gérer vos rapports en toute simplicité.</p>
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
                Connexion
              </h2>
              <p className="text-center text-gray-600 mt-3">
                Pas encore de compte ?{" "}
                <Link
                  to="/auth/signup"
                  className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
                >
                  Inscrivez-vous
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
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-base font-medium text-gray-700">
                      Mot de passe
                    </Label>
                    <Link to="/auth/reset-password" className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
                      Mot de passe oublié ?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Votre mot de passe"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="pl-10 py-6 text-base border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full py-6 text-base bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium rounded-lg transition-all duration-200"
                  disabled={loading}
                >
                  {loading ? (
                    "Connexion en cours..."
                  ) : (
                    <>
                      Se connecter <ArrowRight className="ml-2" size={18} />
                    </>
                  )}
                </Button>

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                    {error}
                  </div>
                )}

                <p className="text-sm text-gray-600 text-center">
                  En vous connectant, vous acceptez nos{" "}
                  <Link to="/terms" className="text-blue-600 hover:text-blue-800">
                    conditions d'utilisation
                  </Link>{" "}
                  et notre{" "}
                  <Link to="/privacy" className="text-blue-600 hover:text-blue-800">
                    politique de confidentialité
                  </Link>
                  .
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
