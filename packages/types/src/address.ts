export interface Address {
  id: string;
  userId?: string;
  type: 'Home' | 'Work' | 'Other' | string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  isDefault: boolean;
  lat?: number;
  lng?: number;
}
