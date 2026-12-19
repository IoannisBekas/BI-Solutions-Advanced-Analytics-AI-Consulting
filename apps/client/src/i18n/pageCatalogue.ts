import { pageTranslations } from "./pageTranslations.generated";
import { pageTranslationOverrides } from "./pageTranslationOverrides";

// Shared by the build and SSR. Only one language is shipped to a translated page.
export const pageCatalogue = { ...pageTranslations, ...pageTranslationOverrides };
