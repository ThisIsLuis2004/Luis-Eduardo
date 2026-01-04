export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface GuestRSVP {
  name: string;
  email: string;
  guests: number;
  message: string;
}

export interface Guest {
  id: string;
  name: string;
  passes: number;
}