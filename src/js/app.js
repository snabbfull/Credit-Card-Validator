/* eslint-disable prettier/prettier */
import visaImg from "../img/visa.png";
import mastercardImg from "../img/mc.png";
import amexImg from "../img/amex.png";
import discoverImg from "../img/discover.png";
import jcbImg from "../img/jcb.png";
import dinersImg from "../img/diners.png";
import { PaymentSystemValidator } from "./validator/validator.js";

document.addEventListener("DOMContentLoaded", () => {
  // Находим основной контейнер
  const container = document.querySelector(".container");

  // Создаём контейнер для логотипов
  const imgContainer = document.createElement("div");
  imgContainer.classList.add("img-container");

  // Добавляем контейнер логотипов в контейнер
  container.prepend(imgContainer);

  // Коллекция логотипов
  const logoImages = [
    { img: visaImg, brand: "visa", alt: "Visa logo — used for demo (educational purpose)" },
    { img: mastercardImg, brand: "mastercard", alt: "MasterCard logo — used for demo (educational purpose)" },
    { img: amexImg, brand: "amex", alt: "American Express logo — used for demo (educational purpose)" },
    { img: discoverImg, brand: "discover", alt: "Discover Int. logo — used for demo (educational purpose)" },
    { img: jcbImg, brand: "jcb", alt: "JCB logo — used for demo (educational purpose)" },
    { img: dinersImg, brand: "diners", alt: "Diners Club logo — used for demo (educational purpose)" },
  ];

  // Добавляем логотипы в контейнер
  logoImages.forEach((element) => {
    const img = document.createElement("img");
    img.classList.add("img");
    img.dataset.brand = element.brand; // <-- Важно!
    img.src = element.img;
    img.alt = element.alt;
    imgContainer.append(img);
  });

  // Создаём форму
  const validatorForm = document.createElement("form");
  validatorForm.classList.add("validator-form");
  container.append(validatorForm);

  // Создаём поле ввода номера карты
  const inputString = document.createElement("input");
  inputString.classList.add("validator-input-string");
  inputString.id = "input-str";
  inputString.type = "text";
  inputString.inputMode = "numeric";
  inputString.pattern = "\\d*";
  inputString.placeholder = "Введите номер карты";
  validatorForm.append(inputString);

  // Элемент для ошибок
  const errorMessage = document.createElement("div");
  errorMessage.classList.add("error-message");
  errorMessage.id = "error-msg";
  container.append(errorMessage); // переместим за форму — логичнее визуально

  // Кнопка проверки
  const validatorBtn = document.createElement("button");
  validatorBtn.type = "submit";
  validatorBtn.classList.add("validator-btn");
  validatorBtn.textContent = "Проверить";
  validatorForm.append(validatorBtn);

  // Кнопка очистки
  const clearBtn = document.createElement("button");
  clearBtn.classList.add("clear-btn");
  clearBtn.textContent = "Очистить";
  clearBtn.type = "button";
  validatorForm.append(clearBtn);

  // Привязываем класс валидатора
  new PaymentSystemValidator(container);
});
