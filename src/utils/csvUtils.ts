
import { Task } from "@/types/Task";
import { format } from "date-fns";

export const exportTasksToCSV = (tasks: Task[]): string => {
  // CSV headers
  const headers = [
    'ID',
    'Date',
    'Description',
    'Observations',
    'Entreprise',
    'Heures travaillées',
    'Taux horaire',
    'Date de création'
  ];

  // Convert tasks to CSV rows
  const rows = tasks.map(task => [
    task.id,
    task.date,
    `"${task.description.replace(/"/g, '""')}"`, // Escape quotes
    `"${(task.observations || '').replace(/"/g, '""')}"`,
    `"${task.company.replace(/"/g, '""')}"`,
    task.hoursworked.toString(),
    task.hourlyrate.toString(),
    task.createdat
  ]);

  // Combine headers and rows
  const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
  
  return csvContent;
};

export const downloadCSVFile = (csvContent: string, filename: string) => {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

export const parseCSVFile = (csvContent: string): Partial<Task>[] => {
  const lines = csvContent.split('\n');
  const headers = lines[0].split(',');
  
  const tasks: Partial<Task>[] = [];
  
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    // Simple CSV parsing (handles quoted fields)
    const values = parseCSVLine(line);
    
    if (values.length >= 7) {
      const task: Partial<Task> = {
        date: values[1],
        description: values[2].replace(/^"|"$/g, '').replace(/""/g, '"'),
        observations: values[3].replace(/^"|"$/g, '').replace(/""/g, '"') || null,
        company: values[4].replace(/^"|"$/g, '').replace(/""/g, '"'),
        hoursworked: parseFloat(values[5]) || 0,
        hourlyrate: parseFloat(values[6]) || 0,
      };
      tasks.push(task);
    }
  }
  
  return tasks;
};

const parseCSVLine = (line: string): string[] => {
  const values: string[] = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    const nextChar = line[i + 1];
    
    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        current += '"';
        i++; // Skip next quote
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      values.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  
  values.push(current);
  return values;
};
