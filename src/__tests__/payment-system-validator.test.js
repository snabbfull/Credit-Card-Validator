/* eslint-disable prettier/prettier */
/* eslint-disable no-undef */
// src/__tests__/payment-system-validator.test.js
import { PaymentSystemValidator } from "../js/validator/validator.js";
import { isValidCardNumber } from "../js/card-number-logic/valid-card-number-logic.js";

// Заглушка для alert
global.alert = jest.fn();

describe("PaymentSystemValidator", () => {
  let container, input, visaImg, mcImg, mirImg, validator;

  beforeEach(() => {
    document.body.innerHTML = `
      <div class="container">
        <form class="validator-form">
          <input class="validator-input-string" type="text"/>
          <button class="validator-btn" type="submit"></button>
          <button class="clear-btn" type="button"></button>
        </form>
        <img class="visa-img" />
        <img class="mc-img" />
        <img class="mir-img" />
      </div>
    `;

    container = document.querySelector(".container");
    input = container.querySelector(".validator-input-string");
    visaImg = container.querySelector(".visa-img");
    mcImg = container.querySelector(".mc-img");
    mirImg = container.querySelector(".mir-img");

    validator = new PaymentSystemValidator(container, { testMode: true });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("скрывает все кроме Visa при вводе номера Visa", () => {
    input.value = "4111111111111111";
    validator.onCardNumberChecker({ preventDefault: jest.fn() });

    expect(visaImg.classList.contains("hidden")).toBe(false);
    expect(mcImg.classList.contains("hidden")).toBe(true);
    expect(mirImg.classList.contains("hidden")).toBe(true);
  });

  test("скрывает все кроме Mastercard при вводе номера MC", () => {
    input.value = "5555555555554444";
    validator.onCardNumberChecker({ preventDefault: jest.fn() });

    expect(visaImg.classList.contains("hidden")).toBe(true);
    expect(mcImg.classList.contains("hidden")).toBe(false);
    expect(mirImg.classList.contains("hidden")).toBe(true);
  });

  test("скрывает все кроме MIR при вводе номера MIR", () => {
    input.value = "2200000000000000";
    validator.onCardNumberChecker({ preventDefault: jest.fn() });

    expect(visaImg.classList.contains("hidden")).toBe(true);
    expect(mcImg.classList.contains("hidden")).toBe(true);
    expect(mirImg.classList.contains("hidden")).toBe(false);
  });

  test("вызывает alert для неизвестной системы", () => {
    input.value = "9999999999999999";
    validator.onCardNumberChecker({ preventDefault: jest.fn() });
    expect(global.alert).toHaveBeenCalledWith("Карта неизвестной платежной системы!");
  });

  test("resetForm очищает input и показывает все логотипы", () => {
    visaImg.classList.add("hidden");
    mcImg.classList.add("hidden");
    mirImg.classList.add("hidden");
    input.value = "1234";

    validator.resetForm();

    expect(input.value).toBe("");
    expect(visaImg.classList.contains("hidden")).toBe(false);
    expect(mcImg.classList.contains("hidden")).toBe(false);
    expect(mirImg.classList.contains("hidden")).toBe(false);
  });
});
