import type { ComponentRef } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Entry } from "../../types/jsonFiles/category.js";

const entriesCountForChunk = 40;

export const useAddEntriesToRenderOnScrollEnd = (entries: Entry[]) => {
  const [entriesToRenderLength, setEntriesToRenderLength] = useState(60);
  const inViewRef = useRef<ComponentRef<"div">>(null);

  const addEntriesToRender = useCallback(() => {
    setEntriesToRenderLength((entriesToRenderLength) => {
      if (entriesToRenderLength < entries.length) {
        return entriesToRenderLength + entriesCountForChunk;
      }
      return entriesToRenderLength;
    });
  }, [entries]);

  useEffect(() => {
    const inViewRefCopy = inViewRef.current;
    if (!inViewRefCopy) {
      return;
    }
    const observer = new IntersectionObserver(([intersectionEntry]) => {
      if (intersectionEntry?.isIntersecting) {
        addEntriesToRender();
      }
    });
    observer.observe(inViewRefCopy);

    return () => {
      observer.disconnect();
    };
  }, [addEntriesToRender]);

  return {
    entriesToRender: entries.slice(0, entriesToRenderLength),
    inViewRef,
  };
};
