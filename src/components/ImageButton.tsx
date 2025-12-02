import type { MouseEventHandler, PropsWithoutRef, ReactNode } from "react";
import useInsertStyleRule from "../hooks/useInsertStyleRule";

/**
 * A Component for making a simple image button
 * @param onClick - A click event listener for the button.
 * @param src - An src attribute for the button's image tag.
 * @param value - A string value for the button's input text.
 * @param style - An object for styling the button.
*/
export default function ImageButton({ onClick, src, value, style: { backgroundColor, border, borderRadius, hoverBackgroundColor, activeBackgroundColor, fontFamily} = {} }: PropsWithoutRef<{ src: string, value: string, onClick?: MouseEventHandler, style?: { backgroundColor?: string, hoverBackgroundColor?: string, activeBackgroundColor?: string, border?: string, borderRadius?: string | number, fontFamily?: string } }>): Promise<ReactNode> | ReactNode {
  useInsertStyleRule([
    `div.anville-image-button:active {
      background-color: ${activeBackgroundColor ?? "#599"};
    }`,
    `div.anville-image-button:hover {
      background-color: ${hoverBackgroundColor ?? "#6cc"};
    }`
  ]);
  return (
    <div style={{ backgroundColor, border, borderRadius, fontFamily }} onClick={onClick} tabIndex={0} className="anville-image-button">
      <img src={src} />
      <i>{value}</i>
    </div>
  )
}