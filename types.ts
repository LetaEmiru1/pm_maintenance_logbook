export interface MaintenanceLog {
  id?: number;
  created_at?: string;
  
  // General Info
  contractor: string;
  location: string;
  technician_name: string;
  technician_phone: string;
  
  // Genset Details
  genset_model: string;
  serial_number: string;
  
  // Technical Readings
  current_running_hour: number;
  capacity_kva: number;
  next_service_hour: number;
  next_service_date: string | null; // YYYY-MM-DD
  
  // Checklist (Boolean Columns in SQL)
  oil_change: boolean;
  oil_filter_change: boolean;
  fuel_filter_change: boolean;
  air_cleaner_change: boolean;
  air_cleaner_cleaning: boolean;
  
  // Evidence
  photo_url: string | null;
}

export type ChecklistItem = 
  | 'Oil Change'
  | 'Oil Filter Change'
  | 'Fuel Filter Change'
  | 'Air Cleaner Change'
  | 'Air Cleaner Cleaning';