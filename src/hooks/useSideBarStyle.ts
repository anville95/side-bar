import { useInsertionEffect } from "react";

const STYLE_BLOCKS = [
  `div#anville-side-bar {
    position: fixed;
    top: 0;
    border: solid 1px #070;
    background-color: #afa;
    z-index: 12;
  }`,
  `div#anville-side-bar b {
    display: table;
    color: darkcyan;
    font-size: 1rem;
    margin: 0 auto;
    border-bottom: solid 1px darkcyan;
    text-align: center;
    user-select: none;
  }`,
  `div#anville-side-bar-child {
    display: table;
    position: relative;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    overflow-y: scroll;
    scrollbar-width: none;
  }`,
  `div#anville-h-resize {
    display: table;
    position: absolute;
    top: 0;
    width: 1px;
    height: 100%;
    border-radius: 0.4rem;
    padding: 0.2rem;
  }`,
  `div#anville-v-resize {
    display: table;
    position: absolute;
    bottom: 0;
    width: 100%;
    height: 1px;
    border-radius: 0.4rem;
    cursor: s-resize;
    padding: 0.2rem;
  }`,
  `input.anville-text-button {
    color: #070;
    font-size: 0.8rem;
    display: table;
    background-color: #aff;
    border: solid 1px #070;
    border-radius: 0.3rem;
    padding: 0.2rem 0.5rem;
    margin: 0.2rem auto;
    user-select: none;
    cursor: pointer;
  }`,
  `div.anville-image-button {
    display: table;
    padding: 0.2rem 0.4rem;
    margin: 0.2rem auto;
    background-color: #aff;
    border: solid 1px #070;
    border-radius: 0.3rem;
    cursor: pointer;
    white-space: nowrap;
  }`,
  `div.anville-image-button img {
    display: inline-table;
    vertical-align: middle;
    height: 1rem;
    margin-right: 0.1rem;
    user-select: none;
  }`,
  `div.anville-image-button i {
    display: inline-table;
    vertical-align: middle;
    font-style: normal;
    font-size: 0.8rem;
    color: #070;
    user-select: none;
  }`
]

/**
 * A custom hook for injecting the package's default style.
*/
function useScrollBarStyle() {
  useInsertionEffect(() => {
    let styleElement = document.getElementById("anville-infinite-scroll-style") as HTMLStyleElement;
    if (!styleElement) {
      styleElement = document.createElement("style");
      styleElement.setAttribute("id", "anville-infinite-scroll-style");
      document.head.appendChild(styleElement);
    }
    STYLE_BLOCKS.map(styleBlock => styleElement.sheet?.insertRule(styleBlock));
    return () => { document.head.removeChild(styleElement); };
  }, []);
}

export default useScrollBarStyle;