
export interface Task {
  id: string;
  userid: string;  // Changed from userId to match database column name
  date: string;
  company: string;
  description: string;
  hoursworked: number;  // Changed from hoursWorked to match database column name
  hourlyrate: number;  // Changed from hourlyRate to match database column name
  observations?: string | null;
  createdat: string;  // Changed from createdAt to match database column name
  weekLabel?: string; // Added for week grouping display
}

export interface TaskWeekGroup {
  weekLabel: string;
  weekStart: Date;
  weekEnd: Date;
  tasks: Task[];
}
