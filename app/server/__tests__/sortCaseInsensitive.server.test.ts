import { sortCaseInsensitive } from "../sortCaseInsensitive.server.js";

describe("sortCaseInsensitive", () => {
  it("Should return shorter string first if it is the same as next", () => {
    const data = sortCaseInsensitive(["Hugo 2", "Hugo"]);
    expect(data).toStrictEqual(["Hugo", "Hugo 2"]);
  });

  it("Should sort case insensitive", () => {
    const data = sortCaseInsensitive(["Hugo 2", "hugo"]);
    expect(data).toStrictEqual(["hugo", "Hugo 2"]);
  });

  it("Should ignore special characters", () => {
    const data = sortCaseInsensitive(["Pandemonium 2", "Pandemonium!"]);
    expect(data).toStrictEqual(["Pandemonium!", "Pandemonium 2"]);
  });

  it("Should ignore additional infos (in brackets)", () => {
    const data = sortCaseInsensitive([
      "Donkey Kong Country (USA)",
      "Donkey Kong Country 2",
    ]);
    expect(data).toStrictEqual([
      "Donkey Kong Country (USA)",
      "Donkey Kong Country 2",
    ]);
  });

  it("Should sort numbers with greater 10", () => {
    const data = sortCaseInsensitive([
      "Final Fantasy 3",
      "Final Fantasy 1",
      "Final Fantasy 6",
      "Final Fantasy 5",
      "Final Fantasy 4",
      "Final Fantasy 9",
      "Final Fantasy 11",
      "Final Fantasy 15",
      "Final Fantasy 10",
    ]);
    expect(data).toStrictEqual([
      "Final Fantasy 1",
      "Final Fantasy 3",
      "Final Fantasy 4",
      "Final Fantasy 5",
      "Final Fantasy 6",
      "Final Fantasy 9",
      "Final Fantasy 10",
      "Final Fantasy 11",
      "Final Fantasy 15",
    ]);
  });

  it("Should sort roman numbers", () => {
    const data = sortCaseInsensitive([
      "I can remember",
      "L'Empereur",
      "Final Fantasy III",
      "Final Fantasy I",
      "Final Fantasy VI",
      "Final Fantasy V",
      "Final Fantasy IV",
      "Final Fantasy IX",
      "Final Fantasy XI",
      "Final Fantasy XV",
      "Final Fantasy X",
    ]);
    expect(data).toStrictEqual([
      "Final Fantasy I",
      "Final Fantasy III",
      "Final Fantasy IV",
      "Final Fantasy V",
      "Final Fantasy VI",
      "Final Fantasy IX",
      "Final Fantasy X",
      "Final Fantasy XI",
      "Final Fantasy XV",
      "I can remember",
      "L'Empereur",
    ]);
  });

  it("Should sort roman numbers and normal numbers", () => {
    const data = sortCaseInsensitive([
      "Wario Land 4",
      "Wario Land",
      "Wario Land 3",
      "Wario Land II",
    ]);
    expect(data).toStrictEqual([
      "Wario Land",
      "Wario Land II",
      "Wario Land 3",
      "Wario Land 4",
    ]);
  });
});
