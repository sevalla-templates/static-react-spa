
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isWithinInterval, addWeeks, differenceInCalendarDays } from "date-fns";
import { fr } from "date-fns/locale";
import { Task } from "@/types/Task";

export interface WeekGroup {
  weekLabel: string;
  weekStart: Date;
  weekEnd: Date;
  tasks: Task[];
}

export function groupTasksByWeek(tasks: Task[], monthStart: Date): WeekGroup[] {
  const weekGroups = [];
  
  // Get the first and last day of the selected month
  const firstDayOfMonth = startOfMonth(monthStart);
  const lastDayOfMonth = endOfMonth(monthStart);
  
  // Start with the first Monday of the month or the Monday before the first day
  let currentWeekStart = startOfWeek(firstDayOfMonth, { weekStartsOn: 1 });
  
  // If the first Monday is before the month, we still want to include it if there are tasks
  // But we'll adjust the display to show from the first day of the month
  if (currentWeekStart < firstDayOfMonth) {
    const hasTasksInFirstWeek = tasks.some(task => {
      const taskDate = new Date(task.date);
      const weekEnd = endOfWeek(currentWeekStart, { weekStartsOn: 1 });
      return isWithinInterval(taskDate, { start: currentWeekStart, end: weekEnd }) &&
             isWithinInterval(taskDate, { start: firstDayOfMonth, end: lastDayOfMonth });
    });
    
    if (hasTasksInFirstWeek) {
      const weekEnd = endOfWeek(currentWeekStart, { weekStartsOn: 1 });
      const displayStart = firstDayOfMonth;
      const displayEnd = weekEnd > lastDayOfMonth ? lastDayOfMonth : weekEnd;
      
      const weekLabel = `Période du ${format(displayStart, "eee dd", { locale: fr })} - ${format(
        displayEnd,
        "eee dd MMM yyyy",
        { locale: fr }
      )}`;

      const weekTasks = tasks.filter((task) => {
        const taskDate = new Date(task.date);
        return isWithinInterval(taskDate, { start: currentWeekStart, end: weekEnd }) &&
               isWithinInterval(taskDate, { start: firstDayOfMonth, end: lastDayOfMonth });
      });

      if (weekTasks.length > 0) {
        weekGroups.push({ 
          weekLabel, 
          weekStart: displayStart, 
          weekEnd: displayEnd, 
          tasks: weekTasks 
        });
      }
    }
    
    // Move to next Monday
    currentWeekStart = addWeeks(currentWeekStart, 1);
  }
  
  // Process remaining weeks in the month
  while (currentWeekStart <= lastDayOfMonth) {
    const weekEnd = endOfWeek(currentWeekStart, { weekStartsOn: 1 });
    const displayEnd = weekEnd > lastDayOfMonth ? lastDayOfMonth : weekEnd;
    
    const weekLabel = `Période du ${format(currentWeekStart, "eee dd", { locale: fr })} - ${format(
      displayEnd,
      "eee dd MMM yyyy",
      { locale: fr }
    )}`;

    const weekTasks = tasks.filter((task) => {
      const taskDate = new Date(task.date);
      return isWithinInterval(taskDate, { start: currentWeekStart, end: weekEnd });
    });

    if (weekTasks.length > 0) {
      weekGroups.push({ 
        weekLabel, 
        weekStart: currentWeekStart, 
        weekEnd: displayEnd, 
        tasks: weekTasks 
      });
    }
    
    // Move to next Monday
    currentWeekStart = addWeeks(currentWeekStart, 1);
  }

  return weekGroups;
}
