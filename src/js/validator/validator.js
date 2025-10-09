/* eslint-disable prettier/prettier */
import { isValidCardNumber } from "../card-number-logic/valid-card-number-logic.js";

export class PaymentSystemValidator {
  constructor(parentEl, options = {}) {
    this.parentEl = parentEl;
    this.testMode = options.testMode || false; // добавляем флаг testMode

    this.onCardNumberChecker = this.onCardNumberChecker.bind(this);
    this.resetForm = this.resetForm.bind(this);

    this.element = this.parentEl.querySelector(PaymentSystemValidator.selector);
    this.submit = this.element.querySelector(PaymentSystemValidator.submitSelector);
    this.input = this.element.querySelector(PaymentSystemValidator.inputSelector);
    this.clear = this.element.querySelector(PaymentSystemValidator.clearSelector);

    this.logos = this.parentEl.querySelectorAll("img");

    this.mirNumberStart = "22";
    this.visaNumberStart = "4";
    this.mcNumberStart = "5";

    this.element.addEventListener("submit", this.onCardNumberChecker);
    this.clear.addEventListener("click", this.resetForm);
  }

  static get submitSelector() {
    return ".validator-btn";
  }

  static get inputSelector() {
    return ".validator-input-string";
  }

  static get selector() {
    return ".validator-form";
  }

  static get clearSelector() {
    return ".clear-btn";
  }

  onCardNumberChecker(e) {
    e.preventDefault();
    const value = this.input.value;

    // отключаем Luhn проверку в режиме теста
    const isValid = isValidCardNumber(value, { useLuhn: !this.testMode });

    if (isValid) {
      if (value.startsWith(this.mirNumberStart)) {
        this.logos.forEach((element) => {
          if (
            element.classList.contains("visa-img") ||
            element.classList.contains("mc-img")
          ) {
            this.hiddenClass(element);
          }
        });
      } else if (value.startsWith(this.visaNumberStart)) {
        this.logos.forEach((element) => {
          if (
            element.classList.contains("mir-img") ||
            element.classList.contains("mc-img")
          ) {
            this.hiddenClass(element);
          }
        });
      } else if (value.startsWith(this.mcNumberStart)) {
        this.logos.forEach((element) => {
          if (
            element.classList.contains("visa-img") ||
            element.classList.contains("mir-img")
          ) {
            this.hiddenClass(element);
          }
        });
      } else {
        alert("Карта неизвестной платежной системы!");
      }
    } else {
      alert("Некорректный номер карты!");
    }
  }

  resetForm() {
    this.input.value = "";
    this.logos.forEach((element) => {
      element.classList.remove("hidden");
    });
  }

  hiddenClass(element) {
    element.classList.add("hidden");
  }
}
