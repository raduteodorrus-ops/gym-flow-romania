export type UserRole = 'super_admin' | 'manager' | 'receptionist' | 'trainer' | 'client';

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  locationId?: string;
  createdAt: string;
}

export interface Location {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  openHours: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  nameRo: string;
  price: number;
  currency: string;
  duration: number; // days
  sessions?: number; // null = unlimited
  allLocations: boolean;
  features: string[];
  featuresRo: string[];
}

export interface Membership {
  id: string;
  userId: string;
  planId: string;
  locationId?: string;
  startDate: string;
  endDate: string;
  sessionsRemaining?: number;
  status: 'active' | 'expired' | 'cancelled' | 'pending';
}

export interface GymClass {
  id: string;
  name: string;
  trainerId: string;
  locationId: string;
  date: string;
  startTime: string;
  endTime: string;
  capacity: number;
  enrolled: number;
  type: string;
}

export interface Booking {
  id: string;
  userId: string;
  classId: string;
  status: 'confirmed' | 'cancelled' | 'attended' | 'no_show';
  createdAt: string;
}

export interface CheckIn {
  id: string;
  userId: string;
  locationId: string;
  timestamp: string;
  method: 'qr' | 'manual';
  verifiedBy?: string;
}

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  description: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  read: boolean;
  createdAt: string;
}
