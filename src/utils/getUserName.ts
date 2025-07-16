
import { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export const getUserName = async (user: User | null): Promise<string> => {
  if (!user) return "";
  
  try {
    // Try to get profile name first
    const { data: profile } = await supabase
      .from("profiles")
      .select("first_name, last_name")
      .eq("id", user.id)
      .single();
    
    if (profile?.first_name) {
      return `${profile.first_name}${profile.last_name ? ' ' + profile.last_name : ''}`;
    }
    
    // Fallback to email
    return user.email?.split('@')[0] || "";
  } catch (error) {
    console.error("Error fetching user name:", error);
    return user.email?.split('@')[0] || "";
  }
};
