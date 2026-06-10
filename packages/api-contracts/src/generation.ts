export type ProductType =
  | "free"
  | "low_ticket_personal_growth"
  | "low_ticket_money"
  | "low_ticket_relationships"
  | "main_product";

export type Gender = "male" | "female" | "not_specified";

export type Language = "ru" | "en";

export type GenerateRequest = {
  name: string;
  birth_date: string;
  birth_time: string;
  birth_city: string;
  gender: Gender;
  product_type: ProductType;
  language: Language;
  personal_request: string | null;
  questionnaire_answers: string[];
};

export type UserData = {
  name: string;
  birth_date: string;
  birth_time: string;
  birth_city: string;
  gender: Gender;
  language: Language;
};

export type AstroCalculateRequest = {
  birth_date: string;
  birth_time: string;
  birth_city: string;
};

export type AstroData = {
  planet_positions: string;
  houses: string;
  aspects: string;
  additional_points: string;
};

export type AstroCalculateResponse = {
  status: string;
  birth_data: AstroCalculateRequest;
  planet_positions: string;
  houses: string;
  aspects: string;
  additional_points: string;
  formatted: AstroData;
};

export type GenerateResponse = {
  generation_id: string;
  status: string;
  product_type: ProductType;
  user_data: UserData;
  astro_data: AstroData;
  generated_text: string;
  pdf_template_key: string;
};

export type GenerationRecord = {
  id: string;
  status: string;
  product_type: ProductType;
  user_data: UserData;
  astro_data_structured: AstroCalculateResponse;
  astro_data_formatted: AstroData;
  prompt_file: string;
  example_files: string[];
  final_prompt: string;
  generated_text: string;
  pdf_template_key: string;
  error: string | null;
  created_at: string;
  updated_at: string;
};
