import { useInsertionEffect } from "react";

/**
 * A function for inserting a style rule from a component at it's initial render.
 * @param rules - A style rule or array of style rules.
*/
export default function useInsertStyleRule(rules: string | string[]) {
  useInsertionEffect(() => {
    let styleElement = document.getElementById("anville-side-bar-style") as HTMLStyleElement;
    if (!styleElement) {
      styleElement = document.createElement("style");
      styleElement.setAttribute("id", "anville-side-bar-style");
      document.head.appendChild(styleElement);
    }
    if (typeof rules === "string") {
      styleElement.sheet?.insertRule(rules);
    } else {
      rules.map(rule => styleElement.sheet?.insertRule(rule));
    }
    return () => { document.head.removeChild(styleElement) };
  }, [])
}