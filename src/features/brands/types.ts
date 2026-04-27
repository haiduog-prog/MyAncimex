export interface Brand {
  [key: string]: unknown;
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  country: string;
  description: string | null;
  status: "active" | "draft";
  created_at: string;
  updated_at: string;
}

export interface BrandFormData {
  name: string;
  slug: string;
  country: string;
  description: string;
  status: "active" | "draft";
  logo_file?: File | null;
}
