export type ViewState = 'dashboard' | 'projects' | 'expenses' | 'calendar' | 'reports' | 'courses' | 'community' | 'settings';

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'In Progress' | 'Completed' | 'Planned' | 'Overdue';
  budgetUsed: number;
  totalBudget: number;
  progress: number; // 0-100
  date: string;
  contributors?: number;
  sharedBy?: string;
}

export interface Expense {
  id: string;
  title: string;
  description: string;
  amount: number;
  category: 'OPEX' | 'CAPEX';
  type: string; // e.g., 'Infrastructure', 'Office Supplies'
  date: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  students: number;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  date: Date;
  type: 'meeting' | 'deadline' | 'event';
}
