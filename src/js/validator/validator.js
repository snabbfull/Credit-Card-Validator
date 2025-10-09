/* eslint-disable prettier/prettier */
import { isValidCardNumber } from "../card-number-logic/valid-card-number-logic.js";

/**
 * PaymentSystemValidator
 * Ожидает в разметке:
 * - форма с селектором .validator-form
 * - input с селектором .validator-input-string
 * - кнопка .validator-btn
 * - кнопка .clear-btn
 * - контейнер/элемент .error-message
 * - логотипы карт <img data-brand="visa">, data-brand values: visa, mastercard, amex, discover, jcb, diners
 */
export class PaymentSystemValidator {
  constructor(parentEl, options = {}) {
    this.parentEl = parentEl;
    this.testMode = options.testMode || false;

    this.onCardNumberChecker = this.onCardNumberChecker.bind(this);
    this.resetForm = this.resetForm.bind(this);

    this.element = this.parentEl.querySelector(PaymentSystemValidator.selector);
    this.submit = this.element.querySelector(PaymentSystemValidator.submitSelector);
    this.input = this.element.querySelector(PaymentSystemValidator.inputSelector);
    this.clear = this.element.querySelector(PaymentSystemValidator.clearSelector);

    this.errorMessage = this.parentEl.querySelector(".error-message");

    // все <img> логотипы внутри parent; используем data-brand для идентификации
    this.logos = Array.from(this.parentEl.querySelectorAll("img[data-brand]"));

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

  // убираем все нецифровые символы
  _normalizePan(value) {
    return (value || "").replace(/\D/g, "");
  }

  // определение схемы по префиксам / диапазонам (подходит для домашней работы)
  detectScheme(pan) {
    if (!pan || pan.length < 1) return "unknown";

    // helper
    const startsWith = (prefix) => pan.startsWith(prefix);
    const inRange = (start, end) => {
      const len = start.length;
      if (pan.length < len) return false;
      const slice = pan.slice(0, len);
      const n = parseInt(slice, 10);
      return n >= parseInt(start, 10) && n <= parseInt(end, 10);
    };

    // Ампер-список (проверяем более специфичные/длинные префиксы первыми)
    // American Express
    if (startsWith("34") || startsWith("37")) return "amex";

    // Discover: 6011, 622126-622925, 644-649, 65
    if (startsWith("6011") || inRange("622126", "622925") || inRange("644", "649") || startsWith("65")) {
      return "discover";
    }

    // JCB: 3528-3589
    if (inRange("3528", "3589")) return "jcb";

    // Diners Club: 300-305, 36, 38, 39
    if (inRange("300", "305") || startsWith("36") || startsWith("38") || startsWith("39")) return "diners";

    // Mastercard: 51-55, 2221-2720 (and starts with 5 general)
    if (inRange("51", "55") || inRange("2221", "2720")) return "mastercard";

    // Visa: starts with 4
    if (startsWith("4")) return "visa";

    return "unknown";
  }

  // показать только логотип найденной схемы, остальные скрыть
  _showSchemeLogo(scheme) {
    // если unknown — скрываем все и покажем сообщение об этом в коде вызывающем
    this.logos.forEach((img) => {
      const brand = img.dataset.brand && img.dataset.brand.toLowerCase();
      if (!brand) return;
      if (scheme === "unknown") {
        img.classList.add("hidden");
        return;
      }
      if (brand === scheme) {
        img.classList.remove("hidden");
      } else {
        img.classList.add("hidden");
      }
    });
  }

  _showAllLogos() {
    this.logos.forEach((img) => img.classList.remove("hidden"));
  }

  _showError(text, ms = 3000) {
    if (!this.errorMessage) return;
    this.errorMessage.textContent = text;
    this.errorMessage.style.display = "block";
    setTimeout(() => {
      this.errorMessage.style.display = "none";
    }, ms);
  }

  onCardNumberChecker(e) {
    e.preventDefault();
    const rawValue = this.input.value;
    const pan = this._normalizePan(rawValue);

    // используем внешний isValidCardNumber; передаём useLuhn в зависимости от режима теста
    const isValid = isValidCardNumber(pan, { useLuhn: !this.testMode });

    if (!isValid) {
      this._showAllLogos(); // или можно скрыть все — тут по вкусу
      this._showError("Некорректный номер карты!");
      return;
    }

    const scheme = this.detectScheme(pan);

    if (scheme === "unknown") {
      // валидный по Luhn, но сеть не опознана
      this._showAllLogos(); // можно скрыть все
      this._showError("Карта неизвестной платежной системы!");
      return;
    }

    // успешное распознавание — показываем только нужный логотип
    this._showSchemeLogo(scheme);
  }

  resetForm() {
    this.input.value = "";
    this._showAllLogos();
    if (this.errorMessage) {
      this.errorMessage.style.display = "none";
      this.errorMessage.textContent = "";
    }
  }
}
