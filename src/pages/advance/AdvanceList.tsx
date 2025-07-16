
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useState } from "react";
import { EditAdvanceDialog } from "@/components/advance/EditAdvanceDialog";
import { useAdvances } from "@/hooks/useAdvances";
import { AdvanceTableRow } from "@/components/advance/AdvanceTableRow";
import { Advance } from "@/types/Advance";
import { useIsAdmin } from "@/hooks/useIsAdmin";

export default function AdvanceList() {
  const navigate = useNavigate();
  const [editingAdvance, setEditingAdvance] = useState<Advance | null>(null);
  const isAdmin = useIsAdmin();
  
  const {
    advances,
    isLoading,
    updateAdvance,
    deleteAdvance
  } = useAdvances();
  
  const handleEditSubmit = async (data: Partial<Advance>) => {
    if (editingAdvance) {
      await updateAdvance({
        id: editingAdvance.id,
        data
      });
      setEditingAdvance(null);
    }
  };
  
  const handleDelete = async (id: string) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette avance/Autre ?")) {
      await deleteAdvance(id);
    }
  };
  
  if (isLoading) {
    return <div className="p-8">Chargement...</div>;
  }
  
  return <div className="container mx-auto py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">
          {isAdmin ? "Liste des Avances ou Autre" : "Mes Avances ou Autre"}
        </h1>
        <Button onClick={() => navigate("/advance/add")}>
          <Plus className="w-4 h-4 mr-2" />
          Ajouter
        </Button>
      </div>

      {advances && advances.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              {/* {isAdmin && <TableHead>Utilisateur</TableHead>} */}
              <TableHead>Type</TableHead>
              <TableHead>Montant</TableHead>
              <TableHead>Motif</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {advances?.map(advance => <AdvanceTableRow key={advance.id} advance={advance} onEdit={setEditingAdvance} onDelete={handleDelete} />)}
          </TableBody>
        </Table>
      ) : (
        <div className="text-center py-8 border rounded-lg bg-gray-50">
          <p className="text-gray-500">
            {isAdmin ? "Aucune avance ou Autre enregistré dans le système." : "Vous n'avez pas encore d'avance ou de Autre enregistré."}
          </p>
        </div>
      )}

      {editingAdvance && <EditAdvanceDialog isOpen={true} onClose={() => setEditingAdvance(null)} onSubmit={handleEditSubmit} defaultValues={{
      type: editingAdvance.type as "avance" | "Autre",
      valeur: editingAdvance.valeur,
      motif: editingAdvance.motif
    }} />}
    </div>;
}
