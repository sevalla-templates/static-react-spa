
// Updated index page to render LandingPage for visitors without login
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import LandingPage from "./LandingPage";
import { useIsAdmin } from "@/hooks/useIsAdmin";

const Index = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const isAdmin = useIsAdmin();

  useEffect(() => {
    if (!loading) {
      if (user) {
        if (isAdmin) {
          navigate("/admin/dashboard");
        } else {
          navigate("/profile");
        }
      }
    }
  }, [user, loading, navigate, isAdmin]);

  // Show LandingPage if not logged in
  if (loading) {
    return <div>Chargement...</div>;
  }

  if (!user) {
    return <LandingPage />;
  }

  return null;
};

export default Index;
