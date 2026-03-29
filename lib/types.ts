export interface Attraction {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  status: boolean; // true = Open, false = Closed
  entry_time: string | null;
  notes: string | null;
  updated_at: string;
}
