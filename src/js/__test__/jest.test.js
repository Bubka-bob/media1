import { parseCoordinates } from "../app.js";

describe("parseCoordinates", () => {
  const testCases = [
    ["51.50851, -0.12572", "51.50851, -0.12572"], // корректные координаты
    ["51.50851,-0.12572", "51.50851, -0.12572"], // корректные координаты без пробела
    ["[51.50851, -0.12572]", "51.50851, -0.12572"], // корректные координаты с квадратными скобками
  ];

  testCases.forEach(([input, expected]) => {
    test(`should parse coordinates from "${input}"`, () => {
      expect(parseCoordinates(input)).toBe(expected);
    });
  });

  // Проверка некорректных координат
  test("should return null for invalid format", () => {
    expect(parseCoordinates("invalid input")).toBeNull();
  });

  test("should return null for out of range latitude", () => {
    expect(parseCoordinates("100, 0")).toBeNull();
  });

  test("should return null for out of range longitude", () => {
    expect(parseCoordinates("51.50851, 200")).toBeNull();
  });
});
