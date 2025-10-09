/* eslint-disable prettier/prettier */
/* eslint-disable no-undef */
import { isValidCardNumber } from "../js/card-number-logic/valid-card-number-logic.js";

describe("isValidCardNumber", () => {
  test("валидная Visa (Luhn)", () => {
    // eslint-disable-next-line no-undef
    expect(isValidCardNumber("4111111111111111")).toBe(true);
  });

  test("валидная Mastercard (Luhn)", () => {
    expect(isValidCardNumber("5555555555554444")).toBe(true);
  });

  test("невалидная карта (Luhn)", () => {
    expect(isValidCardNumber("2222222222222222")).toBe(false);
  });

  test("валидная карта в тестовом режиме (Luhn отключен)", () => {
    expect(isValidCardNumber("2222222222222222", { useLuhn: false })).toBe(true);
    expect(isValidCardNumber("1234567890123456", { useLuhn: false })).toBe(true);
  });

  test("невалидная длина", () => {
    expect(isValidCardNumber("12345678", { useLuhn: false })).toBe(false);
    expect(isValidCardNumber("12345678901234567890", { useLuhn: false })).toBe(false);
  });
});
