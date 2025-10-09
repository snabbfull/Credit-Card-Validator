/* eslint-disable prettier/prettier */
/* eslint-disable no-undef */
import { PaymentSystemValidator } from "../js/validator/validator.js";

describe("PaymentSystemValidator", () => {
  let container, input, validator;
  let visaImg, mcImg, amexImg, discoverImg, jcbImg, dinersImg;

  beforeEach(() => {
    document.body.innerHTML = `
      <div class="container">
        <form class="validator-form">
          <input class="validator-input-string" type="text"/>
          <button class="validator-btn" type="submit">Проверить</button>
          <button class="clear-btn" type="button">Очистить</button>
        </form>
        <div class="img-container">
          <img data-brand="visa" />
          <img data-brand="mastercard" />
          <img data-brand="amex" />
          <img data-brand="discover" />
          <img data-brand="jcb" />
          <img data-brand="diners" />
        </div>
        <div class="error-message"></div>
      </div>
    `;

    container = document.querySelector(".container");
    input = container.querySelector(".validator-input-string");

    // логотипы
    visaImg = container.querySelector('img[data-brand="visa"]');
    mcImg = container.querySelector('img[data-brand="mastercard"]');
    amexImg = container.querySelector('img[data-brand="amex"]');
    discoverImg = container.querySelector('img[data-brand="discover"]');
    jcbImg = container.querySelector('img[data-brand="jcb"]');
    dinersImg = container.querySelector('img[data-brand="diners"]');

    // создаём экземпляр класса
    validator = new PaymentSystemValidator(container, { testMode: true });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("скрывает все кроме Visa при вводе номера Visa", () => {
    input.value = "4111111111111111"; // Visa
    validator.onCardNumberChecker({ preventDefault: jest.fn() });

    expect(visaImg.classList.contains("hidden")).toBe(false);
    expect(mcImg.classList.contains("hidden")).toBe(true);
    expect(amexImg.classList.contains("hidden")).toBe(true);
    expect(discoverImg.classList.contains("hidden")).toBe(true);
    expect(jcbImg.classList.contains("hidden")).toBe(true);
    expect(dinersImg.classList.contains("hidden")).toBe(true);
  });

  test("скрывает все кроме MasterCard при вводе номера MasterCard", () => {
    input.value = "5555555555554444"; // MasterCard
    validator.onCardNumberChecker({ preventDefault: jest.fn() });

    expect(visaImg.classList.contains("hidden")).toBe(true);
    expect(mcImg.classList.contains("hidden")).toBe(false);
    expect(amexImg.classList.contains("hidden")).toBe(true);
    expect(discoverImg.classList.contains("hidden")).toBe(true);
    expect(jcbImg.classList.contains("hidden")).toBe(true);
    expect(dinersImg.classList.contains("hidden")).toBe(true);
  });

  test("скрывает все кроме American Express при вводе AmEx", () => {
    input.value = "378282246310005"; // AmEx
    validator.onCardNumberChecker({ preventDefault: jest.fn() });

    expect(amexImg.classList.contains("hidden")).toBe(false);
    expect(visaImg.classList.contains("hidden")).toBe(true);
    expect(mcImg.classList.contains("hidden")).toBe(true);
    expect(discoverImg.classList.contains("hidden")).toBe(true);
    expect(jcbImg.classList.contains("hidden")).toBe(true);
    expect(dinersImg.classList.contains("hidden")).toBe(true);
  });

  test("скрывает все кроме Discover при вводе Discover", () => {
    input.value = "6011111111111117"; // Discover
    validator.onCardNumberChecker({ preventDefault: jest.fn() });

    expect(discoverImg.classList.contains("hidden")).toBe(false);
    expect(visaImg.classList.contains("hidden")).toBe(true);
    expect(mcImg.classList.contains("hidden")).toBe(true);
    expect(amexImg.classList.contains("hidden")).toBe(true);
    expect(jcbImg.classList.contains("hidden")).toBe(true);
    expect(dinersImg.classList.contains("hidden")).toBe(true);
  });

  test("скрывает все кроме JCB при вводе JCB", () => {
    input.value = "3528000700000000"; // JCB
    validator.onCardNumberChecker({ preventDefault: jest.fn() });

    expect(jcbImg.classList.contains("hidden")).toBe(false);
  });

  test("скрывает все кроме Diners при вводе Diners", () => {
    input.value = "30569309025904"; // Diners Club
    validator.onCardNumberChecker({ preventDefault: jest.fn() });

    expect(dinersImg.classList.contains("hidden")).toBe(false);
  });

  test("показывает сообщение об ошибке при неизвестной системе", () => {
    input.value = "9999999999999999";
    const error = container.querySelector(".error-message");
    validator.onCardNumberChecker({ preventDefault: jest.fn() });

    expect(error.style.display).toBe("block");
    expect(error.textContent).toContain("Карта неизвестной платежной системы!");
  });

  test("resetForm очищает поле и показывает все логотипы", () => {
    const imgs = container.querySelectorAll("img");
    imgs.forEach((img) => img.classList.add("hidden"));
    input.value = "1234";

    validator.resetForm();

    imgs.forEach((img) => expect(img.classList.contains("hidden")).toBe(false));
    expect(input.value).toBe("");
  });
});

