export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl: string | null;
  reff_code?: string;
  dompet_kebaikan?: {
    saldo: number;
  };
}
