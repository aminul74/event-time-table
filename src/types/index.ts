export interface Event {
  id?: string;
  venue: number;
  start: number;
  duration: number;
  title: string;
  color: string;
  day: number;
}

export interface Venue {
  name: string;
  color: string;
}
