export const PRODUCT_TYPES = [
  "free",
  "low_ticket_personal_growth",
  "low_ticket_money",
  "low_ticket_relationships",
  "main_product",
] as const;

export type ProductType = (typeof PRODUCT_TYPES)[number];

export type Gender = "male" | "female" | "not_specified";

export type Language = "ru" | "en";

export const GENERATION_STATUSES = [
  "created",
  "validating",
  "calculating_astro",
  "astro_calculated",
  "building_prompt",
  "prompt_built",
  "generating_text",
  "completed",
  "failed",
] as const;

export type GenerationStatus = (typeof GENERATION_STATUSES)[number];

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

export type GenerationError = {
  error_code: string;
  message: string;
  stage: string;
};

export type GenerationAstroData = {
  structured: AstroCalculateResponse;
  formatted: AstroFormattedBlocks;
};

export type GenerateResponse = {
  generation_id: string;
  status: GenerationStatus;
  product_type: ProductType;
  user_data: UserData;
  astro_data: GenerationAstroData;
  generated_text: string;
  pdf_template_key: string;
};

export type GenerationRecord = {
  id: string;
  status: GenerationStatus;
  product_type: ProductType;
  user_data: UserData;
  astro_data: GenerationAstroData | null;
  prompt_file: string | null;
  example_files: string[];
  final_prompt: string | null;
  generated_text: string | null;
  pdf_template_key: string | null;
  error: GenerationError | null;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
  failed_at: string | null;
};

export type GenerationListItem = {
  id: string;
  status: GenerationStatus;
  product_type: ProductType;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
  failed_at: string | null;
};

export type GenerationListResponse = {
  items: GenerationListItem[];
};

export function isProductType(value: string): value is ProductType {
  return PRODUCT_TYPES.includes(value as ProductType);
}

export function isGenerationStatus(value: string): value is GenerationStatus {
  return GENERATION_STATUSES.includes(value as GenerationStatus);
}

export function isCompletedGeneration(response: GenerateResponse): boolean {
  return response.status === "completed";
}

export function getGenerationResultText(response: GenerateResponse): string {
  return response.generated_text;
}
