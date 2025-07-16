
import AddAdvanceForm from "@/components/advance/AddAdvanceForm";

export default function AddAdvance() {
  return (
    <div className="container mx-auto py-6">
      <h1 className="text-2xl font-bold mb-6">Ajouter une avance ou Autre</h1>
      <p className="text-gray-600 mb-4">Utilisez ce formulaire pour ajouter une nouvelle avance ou un Autre.</p>
      <AddAdvanceForm />
    </div>
  );
}
