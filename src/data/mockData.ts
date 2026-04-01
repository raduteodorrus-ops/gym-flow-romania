import { Location, MembershipPlan, User, GymClass, Membership, Booking, CheckIn, Payment } from '@/types';

export const locations: Location[] = [
  { id: 'loc-1', name: 'The Fitness Lab Lupeni', city: 'Lupeni', address: 'Str. Republicii 45', phone: '0254 560 123', openHours: '06:00 - 22:00' },
  { id: 'loc-2', name: 'The Fitness Lab Vulcan', city: 'Vulcan', address: 'Str. Traian 12', phone: '0254 570 456', openHours: '07:00 - 21:00' },
  { id: 'loc-3', name: 'The Fitness Lab Petroșani', city: 'Petroșani', address: 'Bd. 1 Decembrie 88', phone: '0254 545 789', openHours: '06:00 - 22:00' },
];

export const plans: MembershipPlan[] = [
  { id: 'plan-1', name: 'Unlimited 30-Day', nameRo: 'Nelimitat 30 Zile', price: 149, currency: 'RON', duration: 30, allLocations: false, features: ['Unlimited access', 'All classes included', 'Locker room access'], featuresRo: ['Acces nelimitat', 'Toate clasele incluse', 'Acces vestiar'] },
  { id: 'plan-2', name: '10-Session Pack', nameRo: 'Pachet 10 Ședințe', price: 99, currency: 'RON', duration: 60, sessions: 10, allLocations: false, features: ['10 sessions', 'Valid 60 days', 'All classes'], featuresRo: ['10 ședințe', 'Valabil 60 zile', 'Toate clasele'] },
  { id: 'plan-3', name: '20-Session Pack', nameRo: 'Pachet 20 Ședințe', price: 179, currency: 'RON', duration: 90, sessions: 20, allLocations: false, features: ['20 sessions', 'Valid 90 days', 'All classes'], featuresRo: ['20 ședințe', 'Valabil 90 zile', 'Toate clasele'] },
  { id: 'plan-4', name: 'All Locations Pass', nameRo: 'Abonament Toate Locațiile', price: 219, currency: 'RON', duration: 30, allLocations: true, features: ['All 3 locations', 'Unlimited access', 'Priority booking'], featuresRo: ['Toate cele 3 locații', 'Acces nelimitat', 'Rezervare prioritară'] },
];

export const demoUsers: User[] = [
  { id: 'u-1', email: 'admin@fitnesslab.ro', name: 'Alexandru Popescu', role: 'super_admin', createdAt: '2024-01-01' },
  { id: 'u-2', email: 'manager@fitnesslab.ro', name: 'Maria Ionescu', role: 'manager', locationId: 'loc-1', createdAt: '2024-01-15' },
  { id: 'u-3', email: 'receptie@fitnesslab.ro', name: 'Elena Dumitrescu', role: 'receptionist', locationId: 'loc-1', createdAt: '2024-02-01' },
  { id: 'u-4', email: 'trainer@fitnesslab.ro', name: 'Andrei Munteanu', role: 'trainer', locationId: 'loc-1', createdAt: '2024-02-10' },
  { id: 'u-5', email: 'client@fitnesslab.ro', name: 'Ioana Popa', role: 'client', phone: '0722 123 456', createdAt: '2024-03-01' },
];

export const demoClasses: GymClass[] = [
  { id: 'cls-1', name: 'HIIT Blast', trainerId: 'u-4', locationId: 'loc-1', date: '2026-04-01', startTime: '08:00', endTime: '09:00', capacity: 20, enrolled: 14, type: 'HIIT' },
  { id: 'cls-2', name: 'Yoga Flow', trainerId: 'u-4', locationId: 'loc-1', date: '2026-04-01', startTime: '10:00', endTime: '11:00', capacity: 15, enrolled: 12, type: 'Yoga' },
  { id: 'cls-3', name: 'Spinning', trainerId: 'u-4', locationId: 'loc-2', date: '2026-04-01', startTime: '18:00', endTime: '19:00', capacity: 25, enrolled: 22, type: 'Cardio' },
  { id: 'cls-4', name: 'CrossFit', trainerId: 'u-4', locationId: 'loc-1', date: '2026-04-02', startTime: '07:00', endTime: '08:00', capacity: 16, enrolled: 10, type: 'CrossFit' },
  { id: 'cls-5', name: 'Pilates', trainerId: 'u-4', locationId: 'loc-3', date: '2026-04-02', startTime: '09:00', endTime: '10:00', capacity: 12, enrolled: 8, type: 'Pilates' },
];

export const demoMembership: Membership = {
  id: 'mem-1', userId: 'u-5', planId: 'plan-1', locationId: 'loc-1',
  startDate: '2026-03-15', endDate: '2026-04-14', status: 'active',
};

export const demoBookings: Booking[] = [
  { id: 'bk-1', userId: 'u-5', classId: 'cls-1', status: 'confirmed', createdAt: '2026-03-30' },
  { id: 'bk-2', userId: 'u-5', classId: 'cls-4', status: 'confirmed', createdAt: '2026-03-30' },
];

export const demoCheckIns: CheckIn[] = [
  { id: 'ci-1', userId: 'u-5', locationId: 'loc-1', timestamp: '2026-04-01T08:02:00', method: 'qr', verifiedBy: 'u-3' },
  { id: 'ci-2', userId: 'u-5', locationId: 'loc-1', timestamp: '2026-03-31T17:45:00', method: 'qr', verifiedBy: 'u-3' },
];

export const demoPayments: Payment[] = [
  { id: 'pay-1', userId: 'u-5', amount: 149, currency: 'RON', status: 'completed', description: 'Nelimitat 30 Zile - Lupeni', createdAt: '2026-03-15' },
  { id: 'pay-2', userId: 'u-5', amount: 149, currency: 'RON', status: 'completed', description: 'Nelimitat 30 Zile - Lupeni', createdAt: '2026-02-15' },
];

export const statsData = {
  activeMembers: 342,
  revenue: 48750,
  checkInsToday: 87,
  expiringMemberships: 23,
  revenueGrowth: 12.5,
  memberGrowth: 8.3,
};
