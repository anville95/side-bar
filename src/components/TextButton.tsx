import type { MouseEventHandler, PropsWithoutRef, ReactNode } from "react";
import useInsertStyleRule from "../hooks/useInsertStyleRule";

/**
 * A Component for creating a simple text button.
 * @param onClick - A click listener for the button.
 * @param style - An object for styling the button.
*/
export default function TextButton({ onClick, style: { backgroundColor, border, borderRadius, hoverBackgroundColor, activeBackgroundColor, fontFamily } = {}, value }: PropsWithoutRef<{ onClick?: MouseEventHandler, value: string, style?: { backgroundColor?: string, border?: string, borderRadius?: string | number, hoverBackgroundColor?: string, activeBackgroundColor?: string, fontFamily?: string } }>): Promise<ReactNode> | ReactNode {
  useInsertStyleRule([
    `input.anville-text-button:active {
      background-color: ${activeBackgroundColor ?? "#599"};
    }`,
    `input.anville-text-button:hover {
      background-color: ${hoverBackgroundColor ?? "#6cc"};
    }`
  ])
  return (
    <input onClick={onClick} style={{ backgroundColor, border, borderRadius, fontFamily }} value={value} type="button" className="anville-text-button" />
  )
}