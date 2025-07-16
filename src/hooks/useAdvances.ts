import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Advance } from "@/types/Advance";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";

export function useAdvances() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const { data: advances, isLoading } = useQuery({
    queryKey: ["advances", user?.id],
    queryFn: async () => {
      if (!user) return [];

      const { data, error } = await supabase
        .from("avance_bonus")
        .select("*")
        .eq("userid", user.id)
        .order("createdat", { ascending: false });

      if (error) throw error;

      return data as Advance[];
    },
  });

  const updateAdvanceMutation = useMutation({
    mutationFn: async (variables: { id: string; data: Partial<Advance> }) => {
      const { error } = await supabase
        .from("avance_bonus")
        .update(variables.data)
        .eq("id", variables.id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["advances"] });
      toast({
        title: "Succès",
        description: "L'avance/Autre a été modifié avec succès.",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Une erreur est survenue lors de la modification.",
      });
      console.error("Update error:", error);
    },
  });

  const deleteAdvanceMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("avance_bonus")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["advances"] });
      toast({
        title: "Succès",
        description: "L'avance/Autre a été supprimé avec succès.",
      });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Erreur",
        description: "Une erreur est survenue lors de la suppression.",
      });
      console.error("Delete error:", error);
    },
  });

  return {
    advances,
    isLoading,
    updateAdvance: updateAdvanceMutation.mutateAsync,
    deleteAdvance: deleteAdvanceMutation.mutateAsync,
  };
}
