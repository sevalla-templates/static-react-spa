import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export function useUsersEmails(userIds: string[]) {
  const [userProfiles, setUserProfiles] = useState<{ id: string; email: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userIds.length === 0) return;

    const fetchProfiles = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("profiles")
        .select("id, email")
        .in("id", userIds);

      if (error) {
        console.error("Erreur récupération des profils :", error.message);
      } else {
        setUserProfiles(data ?? []);
      }

      setLoading(false);
    };

    fetchProfiles();
  }, [userIds]);

  return { userProfiles, loading };
}
