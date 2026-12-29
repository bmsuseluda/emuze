import { parseRoman } from "@ultirequiem/roman";
import { log } from "./debug.server.js";
import naturalCompare from "natural-compare-lite";

export const parseRomanToNumber = (romanAsString: string): string => {
  try {
    const num = parseRoman(romanAsString.toUpperCase());
    if (num < 100) {
      return num.toString();
    }
  } catch (error) {
    log("error", "parseRomanToNumber", romanAsString, error);
    return romanAsString;
  }

  return romanAsString;
};

const normalizeString = (a: string) =>
  a
    .toLowerCase()
    .replace(/\(.*\)/gi, "")
    .replace(/(?!^)\b[xliv]+\b/g, (match) => parseRomanToNumber(match))
    .replace(/[`~!@#$%^&*()_|+\-=?;:'",.]/gi, "")
    .trim();

interface Comparable {
  original: unknown;
  toCompare: string;
}

const sort = ({ toCompare: a }: Comparable, { toCompare: b }: Comparable) =>
  naturalCompare(a, b);

export const sortCaseInsensitive = (listToSort: string[]) =>
  listToSort
    .map((original) => ({
      original,
      toCompare: normalizeString(original),
    }))
    .sort(sort)
    .map(({ original }) => original);

export const sortCaseInsensitiveObject = <T extends object>(
  listToSort: T[],
  getStringToCompare: (objectToCompare: T) => string,
) =>
  listToSort
    .map((original) => ({
      original,
      toCompare: normalizeString(getStringToCompare(original)),
    }))
    .sort(sort)
    .map(({ original }) => original);

export const sortDateTime = (a: number, b: number) => b - a;
