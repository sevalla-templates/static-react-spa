
import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Upload, FileText, AlertTriangle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useTasks } from '@/hooks/use-tasks';
import { supabase } from '@/integrations/supabase/client';
import { exportTasksToCSV, downloadCSVFile, parseCSVFile } from '@/utils/csvUtils';
import { useToast } from '@/hooks/use-toast';
import Swal from 'sweetalert2';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export function BackupRestorePanel() {
  const { user } = useAuth();
  const { tasks } = useTasks();
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleExportTasks = async () => {
    if (!tasks.length) {
      toast({
        variant: "destructive",
        title: "Aucune donnée à exporter",
        description: "Vous n'avez aucune tâche à sauvegarder.",
      });
      return;
    }

    setIsExporting(true);
    try {
      const csvContent = exportTasksToCSV(tasks);
      const filename = `sauvegarde_taches_${format(new Date(), 'yyyy-MM-dd_HH-mm-ss', { locale: fr })}.csv`;
      
      downloadCSVFile(csvContent, filename);
      
      toast({
        title: "Sauvegarde réussie",
        description: `${tasks.length} tâches exportées dans ${filename}`,
      });
    } catch (error) {
      console.error('Erreur lors de l\'export:', error);
      toast({
        variant: "destructive",
        title: "Erreur d'export",
        description: "Impossible d'exporter les données.",
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleImportTasks = async (file: File) => {
    if (!user) return;

    setIsImporting(true);
    try {
      const csvContent = await file.text();
      const parsedTasks = parseCSVFile(csvContent);

      if (!parsedTasks.length) {
        toast({
          variant: "destructive",
          title: "Fichier vide",
          description: "Aucune tâche trouvée dans le fichier CSV.",
        });
        return;
      }

      // Confirm import
      const result = await Swal.fire({
        title: 'Confirmer la restauration',
        html: `
          <p>Voulez-vous restaurer <strong>${parsedTasks.length}</strong> tâches ?</p>
          <div class="mt-3 p-3 bg-orange-50 border border-orange-200 rounded">
            <div class="flex items-center">
              <svg class="w-5 h-5 text-orange-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path>
              </svg>
              <span class="text-orange-800 text-sm font-medium">Cette action ajoutera de nouvelles tâches</span>
            </div>
          </div>
        `,
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Oui, restaurer',
        cancelButtonText: 'Annuler',
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33'
      });

      if (!result.isConfirmed) return;

      // Import tasks to database - ensure all required fields are present
      const tasksToInsert = parsedTasks
        .filter(task => task.date && task.description && task.company) // Filter out incomplete tasks
        .map(task => ({
          userid: user.id,
          date: task.date!,
          description: task.description!,
          observations: task.observations || null,
          company: task.company!,
          hoursworked: task.hoursworked || 0,
          hourlyrate: task.hourlyrate || 0,
          createdat: new Date().toISOString(),
        }));

      if (tasksToInsert.length === 0) {
        toast({
          variant: "destructive",
          title: "Données invalides",
          description: "Aucune tâche valide trouvée dans le fichier.",
        });
        return;
      }

      const { error } = await supabase
        .from('tasks')
        .insert(tasksToInsert);

      if (error) throw error;

      await Swal.fire({
        title: 'Restauration réussie !',
        text: `${tasksToInsert.length} tâches ont été restaurées avec succès.`,
        icon: 'success',
        confirmButtonText: 'OK',
        confirmButtonColor: '#3085d6'
      });

      // Refresh page to show new tasks
      window.location.reload();

    } catch (error) {
      console.error('Erreur lors de l\'import:', error);
      Swal.fire({
        title: 'Erreur de restauration',
        text: 'Impossible de restaurer les données. Vérifiez le format du fichier.',
        icon: 'error',
        confirmButtonText: 'OK',
        confirmButtonColor: '#d33'
      });
    } finally {
      setIsImporting(false);
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'text/csv') {
      handleImportTasks(file);
    } else {
      toast({
        variant: "destructive",
        title: "Format invalide",
        description: "Veuillez sélectionner un fichier CSV valide.",
      });
    }
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Sauvegarde des données
          </CardTitle>
          <CardDescription>
            Exportez toutes vos tâches dans un fichier CSV pour créer une sauvegarde.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <FileText className="h-4 w-4" />
              <span>{tasks.length} tâche(s) disponible(s)</span>
            </div>
            <Button 
              onClick={handleExportTasks}
              disabled={isExporting || !tasks.length}
            >
              <Download className="h-4 w-4 mr-2" />
              {isExporting ? 'Export en cours...' : 'Exporter en CSV'}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Restauration des données
          </CardTitle>
          <CardDescription>
            Importez un fichier CSV de sauvegarde pour restaurer vos tâches.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-amber-800">
                <p className="font-medium">Attention :</p>
                <p>La restauration ajoutera de nouvelles tâches à votre liste existante. Les doublons ne seront pas vérifiés automatiquement.</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Format accepté : fichier .csv uniquement
              </div>
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <Button 
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isImporting}
                  variant="outline"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {isImporting ? 'Import en cours...' : 'Sélectionner un fichier CSV'}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
