export type ProductType =
  | "free"
  | "low_ticket_personal_growth"
  | "low_ticket_money"
  | "low_ticket_relationships"
  | "main_product";

export type Gender = "male" | "female" | "not_specified";

export type Language = "ru" | "en";

export type QuestionnaireAnswer = {
  question: string;
  answer: string;
};

export type GenerateRequest = {
  name: string;
  birth_date: string;
  birth_time: string;
  birth_city: string;
  gender: Gender;
  product_type: ProductType;
  language: Language;
  personal_request: string | null;
  questionnaire_answers: QuestionnaireAnswer[];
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

export type BirthData = {
  birth_date: string;
  birth_time: string;
  birth_city: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
  utc_datetime: string;
  julian_day: number;
};

export type PlanetPosition = {
  planet: string;
  sign: string;
  degree: number;
  minute: number;
  longitude: number;
  house: number;
  is_retrograde: boolean;
  formatted: string;
};

export type HousePosition = {
  house: number;
  sign: string;
  degree: number;
  minute: number;
  longitude: number;
  formatted: string;
};

export type Aspect = {
  planet_1: string;
  planet_2: string;
  aspect: string;
  exact_angle: number;
  orb_degree: number;
  orb_minute: number;
  formatted: string;
};

export type AdditionalPoint = {
  name: string;
  sign: string;
  degree: number;
  minute: number;
  longitude: number;
  is_retrograde?: boolean;
  formatted: string;
};

export type AstroFormattedBlocks = {
  planet_positions: string;
  houses: string;
  aspects: string;
  additional_points: string;
};

export type AstroCalculateResponse = {
  status: string;
  birth_data: BirthData;
  planet_positions: PlanetPosition[];
  houses: HousePosition[];
  aspects: Aspect[];
  additional_points: AdditionalPoint[];
  formatted: AstroFormattedBlocks;
};

export type GenerateResponse = {
  generation_id: string;
  status: string;
  product_type: ProductType;
  user_data: UserData;
  astro_data: AstroCalculateResponse;
  generated_text: string;
  pdf_template_key: string;
};

export type GenerationRecord = {
  id: string;
  status: string;
  product_type: ProductType;
  user_data: UserData;
  astro_data_structured: AstroCalculateResponse;
  astro_data_formatted: AstroFormattedBlocks;
  prompt_file: string;
  example_files: string[];
  final_prompt: string;
  generated_text: string;
  pdf_template_key: string;
  error: string | null;
  created_at: string;
  updated_at: string;
};
