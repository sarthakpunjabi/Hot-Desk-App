export interface Desk {
  id: string;
  status: 'available' | 'partially' | 'booked' | 'maintenance';
  utilities: {
    wifi?: boolean;
    monitor?: boolean;
    usb?: boolean;
    coffee?: boolean;
  };
  issues?: string;
  bookings: { period: 'full' | 'half'; user: string }[];
}
