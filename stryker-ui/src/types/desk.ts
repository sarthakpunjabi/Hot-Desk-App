export interface Desk {
  id: string;
  status: "available" | "partially" | "booked" | "maintenance";
  consecutiveDaysBooked?: number;
  hasIssues?: boolean;
  utilities: {
    wifi?: boolean;
    monitor?: boolean;
    usb?: boolean;
    coffee?: boolean;
  };
  bookings: { period: "full" | "half"; user: string }[];
  issues?: string;
}
