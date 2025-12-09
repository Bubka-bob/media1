import {
  getGeolocation,
  processManualCoordinates,
  hideModalWindow,
} from "./app.js";

export function addBtnHendler() {
  const addBtn = document.querySelector(".btn");

  addBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    const field = document.querySelector(".text");
    const currentText = field.value.trim();

    if (!currentText) return;
    let coordinates;
    try {
      coordinates = await getGeolocation();
    } catch (_) {
      // Ничего не делаем, просто подавляем ошибку
    }

    if (!coordinates) {
      createModalWindow(currentText);
    } else {
      await createMessage(currentText, coordinates);
    }

    field.value = "";
  });
}

export function patternMessage(text, coordinates) {
  const container = document.querySelector(".messages");

  const message = document.createElement("div");
  message.classList.add("message");

  const textMesage = document.createElement("span");
  textMesage.classList.add("textMesage");
  textMesage.textContent = text;

  const timeStamp = document.createElement("span");
  timeStamp.classList.add("timestamp");

  const dateTimeFormatOptions = {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
  };

  timeStamp.textContent = new Date().toLocaleString(
    "ru",
    dateTimeFormatOptions,
  );

  const geoSpan = document.createElement("span");
  geoSpan.classList.add("geo");
  geoSpan.textContent = coordinates || "-";

  message.append(timeStamp);
  message.append(textMesage);
  message.append(geoSpan);

  container.prepend(message);

  return message;
}

export async function createMessage(text, coordinates) {
  const message = patternMessage(text, coordinates);
  return message;
}

export function createModalWindow(originalText) {
  const existingModal = document.querySelector(".notification");
  if (existingModal) {
    existingModal.remove();
  }
  const body = document.getElementsByTagName("body")[0];
  const container = document.createElement("div");
  container.classList.add("notification");
  container.style.display = "flex";

  const textInfo = document.createElement("span");
  textInfo.classList.add("textMesage");
  textInfo.innerHTML =
    "Что-то пошло не так.<br>К сожалению, нам не удалось определить ваше местоположение. Дайте разрешение на использование геолокации, либо введите координаты вручную.<br>Широта и долгота через запятую.";

  const form = document.createElement("form");
  form.classList.add("form");

  const field = document.createElement("textarea");
  field.classList.add("textCoord");
  field.placeholder = "51.50851, -0.12572";

  const buttonOk = document.createElement("button");
  buttonOk.classList.add("btnOk");
  buttonOk.textContent = "OK";
  buttonOk.addEventListener("click", (e) =>
    processManualCoordinates(e, originalText),
  );

  const buttonCancel = document.createElement("button");
  buttonCancel.classList.add("btnCancel");
  buttonCancel.textContent = "Отмена";
  buttonCancel.addEventListener("click", hideModalWindow);

  const errorMessage = document.createElement("div");
  errorMessage.classList.add("errorMessage");

  form.append(errorMessage);
  form.append(field);
  form.append(buttonOk);
  form.append(buttonCancel);

  container.append(textInfo);
  container.append(form);

  body.append(container);
}
