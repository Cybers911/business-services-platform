export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  company?: string;
  phone?: string;
  companySize?: 'SMALL' | 'MEDIUM' | 'LARGE';
  roles: string[];
}

export interface Service {
  id: number;
  name: string;
  description: string;
  fullDescription: string;
  category: 'SOFTWARE_DEVELOPMENT' | 'CYBERSECURITY' | 'CONSULTING' | 'MAINTENANCE';
  features: string[];
  basePrice: number;
  pricingModel: 'FIXED' | 'HOURLY' | 'PROJECT_BASED' | 'SUBSCRIPTION';
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface SignUpRequest {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  company?: string;
  phone?: string;
  companySize?: 'SMALL' | 'MEDIUM' | 'LARGE';
}

export interface AuthResponse {
  accessToken: string;
  tokenType: string;
  username: string;
  email: string;
  roles: string[];
}
