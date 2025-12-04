import { createModalWindow, addBtnHendler, createMessage } from "./DOM.js";

document.addEventListener("DOMContentLoaded", () => {
  addBtnHendler();
});

export function getGeolocation() {
  return new Promise((resolve, reject) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        function (data) {
          const { latitude, longitude } = data.coords;
          resolve(`${latitude}, ${longitude}`);
        },
        function (err) {
          console.error(err);
          createModalWindow();
          reject(err);
        },
      );
    } else {
      reject(new Error("Геолокация не поддерживается браузером"));
    }
  });
}

export function parseCoordinates(input) {
  input = input.replace(/[[]/g, "").trim();

  const [latStr, lonStr] = input.split(",").map((str) => str.trim());

  const latitude = parseFloat(latStr);
  const longitude = parseFloat(lonStr);

  if (
    isNaN(latitude) ||
    isNaN(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    return null;
  }

  return `${latitude}, ${longitude}`;
}

export function hideModalWindow() {
  const modal = document.querySelector(".notification");
  modal.remove();
}

export function processManualCoordinates(e) {
  e.preventDefault();

  const field = document.querySelector(".textCoord");
  const value = field.value;
  if (value.trim() === "") {
    return;
  }

  const coords = parseCoordinates(value);
  if (coords) {
    const fieldText = document.querySelector(".text").value;
    createMessage(fieldText, coords);
    hideModalWindow();
  } else {
    const errorMsg = document.querySelector(".errorMessage");
    errorMsg.textContent = "Ошибка: Неверный формат координат!";
    errorMsg.style.display = "block";
  }
}
