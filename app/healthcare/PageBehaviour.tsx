"use client";
import { useEffect } from "react";
import { init } from "./init";

/** Wires up the interactive parts of /healthcare once its markup is in the document. */
export function PageBehaviour() {
  useEffect(() => { init(); }, []);
  return null;
}
