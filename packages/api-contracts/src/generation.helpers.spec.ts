import {
  GENERATION_STATUSES,
  PRODUCT_TYPES,
  getGenerationResultText,
  isCompletedGeneration,
  isGenerationStatus,
  isProductType,
  type GenerateResponse,
} from "./generation";

const sampleResponse: GenerateResponse = {
  generation_id: "gen_test_001",
  status: "completed",
  product_type: "free",
  user_data: {
    name: "Анна",
    birth_date: "1998-07-23",
    birth_time: "00:00",
    birth_city: "Москва",
    gender: "female",
    language: "ru",
  },
  astro_data: {
    structured: {
      status: "completed",
      birth_data: {
        birth_date: "1998-07-23",
        birth_time: "00:00",
        birth_city: "Москва",
        country: "Development",
        latitude: 55.7558,
        longitude: 37.6173,
        timezone: "Europe/Moscow",
        utc_datetime: "1998-07-22T20:00:00Z",
        julian_day: 2451017.333333,
      },
      planet_positions: [],
      houses: [],
      aspects: [],
      additional_points: [],
      formatted: {
        planet_positions: "",
        houses: "",
        aspects: "",
        additional_points: "",
      },
    },
    formatted: {
      planet_positions: "",
      houses: "",
      aspects: "",
      additional_points: "",
    },
  },
  generated_text: "Sample result",
  pdf_template_key: "free_default",
};

const firstProduct = PRODUCT_TYPES[0];
const firstStatus = GENERATION_STATUSES[0];

if (!isProductType(firstProduct)) {
  throw new Error("Expected product type helper to accept known product type");
}

if (!isGenerationStatus(firstStatus)) {
  throw new Error("Expected generation status helper to accept known status");
}

if (!isCompletedGeneration(sampleResponse)) {
  throw new Error("Expected completed generation helper to detect completed response");
}

if (getGenerationResultText(sampleResponse) !== "Sample result") {
  throw new Error("Expected result text helper to return generated text");
}
