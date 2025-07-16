import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { Task } from "@/types/Task";
import { useNavigate } from "react-router-dom";
import { format, parse, startOfMonth, endOfMonth, startOfYear, endOfYear, getWeek, startOfWeek, endOfWeek } from "date-fns";
import { fr } from "date-fns/locale";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";

type FilterPeriod = "week" | "month" | "year";
type ReportSummary = {
  period: string;
  totalHours: number;
  totalAmount: number;
  startDate: Date;
  endDate: Date;
  tasks: Task[];
};

const ReportHistory = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterPeriod, setFilterPeriod] = useState<FilterPeriod>("month");
  const [reportSummaries, setReportSummaries] = useState<ReportSummary[]>([]);
  
  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
      return;
    }
    
    fetchAllTasks();
  }, [user]);
  
  useEffect(() => {
    if (tasks.length > 0) {
      generateReportSummaries();
    }
  }, [tasks, filterPeriod]);
  
  const fetchAllTasks = async () => {
    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from("tasks")
        .select("*")
        .eq("userid", user?.id)
        .order("date", { ascending: false });
      
      if (error) throw error;
      
      setTasks(data || []);
    } catch (error) {
      console.error("Erreur lors de la récupération des tâches:", error);
    } finally {
      setLoading(false);
    }
  };
  
  const generateReportSummaries = () => {
    if (tasks.length === 0) return;
    
    const tasksByPeriod = new Map<string, Task[]>();
    
    tasks.forEach(task => {
      const taskDate = new Date(task.date);
      let periodKey: string;
      let startDate: Date;
      let endDate: Date;
      
      if (filterPeriod === "week") {
        const weekNum = getWeek(taskDate, { weekStartsOn: 1 });
        const year = taskDate.getFullYear();
        periodKey = `S${weekNum} ${year}`;
        startDate = startOfWeek(taskDate, { weekStartsOn: 1 });
        endDate = endOfWeek(taskDate, { weekStartsOn: 1 });
      } else if (filterPeriod === "month") {
        periodKey = format(taskDate, 'MMMM yyyy', { locale: fr });
        startDate = startOfMonth(taskDate);
        endDate = endOfMonth(taskDate);
      } else {
        periodKey = format(taskDate, 'yyyy');
        startDate = startOfYear(taskDate);
        endDate = endOfYear(taskDate);
      }
      
      if (!tasksByPeriod.has(periodKey)) {
        tasksByPeriod.set(periodKey, []);
      }
      tasksByPeriod.get(periodKey)?.push(task);
    });
    
    const summaries: ReportSummary[] = Array.from(tasksByPeriod.entries()).map(([period, periodTasks]) => {
      const totalHours = periodTasks.reduce((sum, task) => sum + Number(task.hoursworked), 0);
      const totalAmount = periodTasks.reduce((sum, task) => sum + (Number(task.hoursworked) * Number(task.hourlyrate)), 0);
      
      // Determine startDate and endDate based on the period
      const firstTask = periodTasks[0];
      let startDate: Date, endDate: Date;
      
      if (filterPeriod === "week") {
        const dateStr = firstTask.date;
        const taskDate = parse(dateStr, 'yyyy-MM-dd', new Date());
        startDate = startOfWeek(taskDate, { weekStartsOn: 1 });
        endDate = endOfWeek(taskDate, { weekStartsOn: 1 });
      } else if (filterPeriod === "month") {
        const dateStr = firstTask.date;
        const taskDate = parse(dateStr, 'yyyy-MM-dd', new Date());
        startDate = startOfMonth(taskDate);
        endDate = endOfMonth(taskDate);
      } else {
        const dateStr = firstTask.date;
        const taskDate = parse(dateStr, 'yyyy-MM-dd', new Date());
        startDate = startOfYear(taskDate);
        endDate = endOfYear(taskDate);
      }
      
      return {
        period,
        totalHours,
        totalAmount,
        startDate,
        endDate,
        tasks: periodTasks,
      };
    });
    
    // Sort summaries by date (latest first)
    summaries.sort((a, b) => b.startDate.getTime() - a.startDate.getTime());
    
    setReportSummaries(summaries);
  };
  
  const viewWeeklyReport = (startDate: Date) => {
    const dateParam = format(startDate, 'yyyy-MM-dd');
    navigate(`/weekly-report?start=${dateParam}`);
  };
  
  const chartData = reportSummaries.map(summary => ({
    name: summary.period,
    hours: summary.totalHours,
    amount: summary.totalAmount
  })).slice(0, 10);
  
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-semibold text-gray-900">
              </h1>
              <div className="w-48">
                <Select value={filterPeriod} onValueChange={(value) => setFilterPeriod(value as FilterPeriod)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filtrer par période" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="week">Semaine</SelectItem>
                    <SelectItem value="month">Mois</SelectItem>
                    <SelectItem value="year">Année</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="mb-8">
              <h2 className="text-lg font-medium mb-4">Aperçu des {filterPeriod === "week" ? "semaines" : filterPeriod === "month" ? "mois" : "années"} récents</h2>
              <div className="h-80">
                <ChartContainer
                  config={{
                    hours: { color: "#3b82f6" },
                    amount: { color: "#10b981" }
                  }}
                >
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis yAxisId="hours" orientation="left" stroke="#3b82f6" />
                    <YAxis yAxisId="amount" orientation="right" stroke="#10b981" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar yAxisId="hours" dataKey="hours" name="Heures" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="amount" dataKey="amount" name="Montant (Ar)" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </div>
            </div>
            
            <div>
              <h2 className="text-lg font-medium mb-4">Liste des rapports</h2>
              {loading ? (
                <div className="text-center py-8">Chargement des données...</div>
              ) : reportSummaries.length === 0 ? (
                <div className="text-center py-8">Aucun rapport disponible</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Période</TableHead>
                      <TableHead>Dates</TableHead>
                      <TableHead>Heures totales</TableHead>
                      <TableHead>Montant total</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {reportSummaries.map((summary, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{summary.period}</TableCell>
                        <TableCell>
                          {format(summary.startDate, 'dd/MM/yyyy')} - {format(summary.endDate, 'dd/MM/yyyy')}
                        </TableCell>
                        <TableCell>{summary.totalHours.toFixed(1)}</TableCell>
                        <TableCell>{summary.totalAmount.toFixed(2)} Ar</TableCell>
                        <TableCell className="text-right">
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="bg-gradient-to-tr from-[#1e3a8a] via-[#f59e0b] to-[#ea580c] border-none text-white hover:from-[#16306e] hover:via-[#d48800] hover:to-[#c25204] transition-colors shadow-md shadow-[#1e3a8a]/40"
                            onClick={() => viewWeeklyReport(summary.startDate)}
                          >
                            Voir le détail
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportHistory;
