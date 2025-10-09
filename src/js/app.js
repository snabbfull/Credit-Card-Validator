import visaImg from "../img/visa.png";
import mastercardImg from "../img/mc.png";
import mirImg from "../img/mir.png";
import { PaymentSystemValidator } from "./validator/validator.js";

document.addEventListener("DOMContentLoaded", () => {
  //Находим основной контейнер
  const container = document.querySelector(".container");

  //Создаем контейнер для добавления логотипов
  const imgContainer = document.createElement("div");
  imgContainer.classList.add("img-container");

  //Добавляем котейнер для логотипов в контейнер
  container.prepend(imgContainer);

  //Создаем коллекцию логотипов
  const logoImages = [
    { img: visaImg, class: "visa-img", alt: "Логотип платежной системы" },
    { img: mastercardImg, class: "mc-img", alt: "Логотип платежной системы" },
    { img: mirImg, class: "mir-img", alt: "Логотип платежной системы" },
  ];

  //Добавляем все логотипы в контейнер
  logoImages.forEach((element) => {
    const img = document.createElement("img");
    img.classList.add("img");
    img.classList.add(element.class);
    img.src = element.img;
    img.alt = element.alt;
    imgContainer.append(img);
  });

  //Создаем форму для валидатора
  const validatorForm = document.createElement("form");
  validatorForm.classList.add("validator-form");

  //Добавляем форму в контейнер
  container.append(validatorForm);

  //Создаем строку ввода номера карты
  const inputString = document.createElement("input");
  inputString.classList.add("validator-input-string");
  inputString.id = "input-str";
  inputString.type = "text";
  inputString.inputMode = "numeric";
  inputString.pattern = "\\d*";
  inputString.placeholder = "Введите номер карты";

  //Добавляем строку ввода в форму
  validatorForm.append(inputString);

  //Создаем кнопку для проверки номера карты
  const validatorBtn = document.createElement("button");
  validatorBtn.type = "submit";
  validatorBtn.classList.add("validator-btn");
  validatorBtn.textContent = "Проверить";

  //Добавляем кнопку в форму
  validatorForm.append(validatorBtn);

  //Создаем кнопку для очистки формы
  const clearBtn = document.createElement("button");
  clearBtn.classList.add("clear-btn");
  clearBtn.textContent = "Очистить";
  clearBtn.type = "button"; //чтобы не было поведения по умолчанию

  //Добавляем кнопку в форму
  validatorForm.append(clearBtn);

  //Привязываем класс к контейнеру
  const form = new PaymentSystemValidator(container);
});
