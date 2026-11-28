import { describe, expect, it } from "vitest";

import { legalUrl, LEGAL_ROUTES, TERMS_VERSION } from "@/data/legalRoutes";
import {
  buildShopRequestInput,
  registreSchema,
  shopRequestErrorField,
  type RegistreValues,
} from "@/pages/Registre";
import { Route } from "@/routes/register";

// A real NIF: production checks the control letter, the prototype example does not.
const validValues: RegistreValues = {
  name: "Calçats Prova",
  taxId: "12345678Z",
  postalCode: "08401",
  address: "Riera 12",
  phone: "600112233",
  email: "botiga@example.com",
  terms: true,
};

describe("shop sign-up", () => {
  it("the register route never redirects an active session away", () => {
    expect((Route.options as { beforeLoad?: unknown }).beforeLoad).toBeUndefined();
  });

  it("every server error lands on the field it talks about", () => {
    expect(shopRequestErrorField("tax_id_taken")).toEqual({
      field: "taxId",
      message: "alta.error.taxIdTaken",
    });
    expect(shopRequestErrorField("email_taken")).toEqual({
      field: "email",
      message: "alta.error.emailTaken",
    });
    expect(shopRequestErrorField("postal_code_not_allowed")).toEqual({
      field: "postalCode",
      message: "alta.error.postalNotAllowed",
    });
    expect(shopRequestErrorField("postal_code_unknown")).toEqual({
      field: "postalCode",
      message: "alta.error.postalUnknown",
    });
    expect(shopRequestErrorField("generic")).toBeNull();
  });

  it("the legal consent version travels with the request", () => {
    const input = buildShopRequestInput(validValues, undefined);
    expect(input.termsVersion).toBe(TERMS_VERSION);
    expect("inviteCode" in input).toBe(false);
  });

  it("the invitation code is sent only when it was in the address", () => {
    const input = buildShopRequestInput(validValues, "VEI123");
    expect(input.inviteCode).toBe("VEI123");
  });

  it("the request is blocked while the legal box is unchecked", () => {
    expect(registreSchema.safeParse({ ...validValues, terms: false }).success).toBe(false);
    expect(registreSchema.safeParse(validValues).success).toBe(true);
  });

  it("legal addresses are built from LEGAL_ROUTES and the app base", () => {
    expect(legalUrl("shopTerms")).toContain(LEGAL_ROUTES.shopTerms);
    expect(legalUrl("privacy")).toContain(LEGAL_ROUTES.privacy);
    expect(legalUrl("shopTerms")).toMatch(/^https?:\/\//);
  });
});
