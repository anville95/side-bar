import { useRef, useState, type CSSProperties, type PropsWithChildren, type ReactNode } from "react";
import useScrollBarStyle from "../hooks/useSideBarStyle";

type SideBarPropsType = PropsWithChildren<{
  title?: string,
  titleStyle?: CSSProperties,
  style?: {
    height?: string | number,
    width?: string | number,
    backgroundColor?: string,
    border?: string,
    borderColor?: string,
    borderRadius?: string | number
  },
  resizeable?: boolean,
  position?: "left" | "right"
}>

/**
 * A Component for creating a very good side bar.
 * @param position? - A value of type "left"|right for showing the position of the side bar.
 * @param resizeable? - A boolean value indicating whether the side bar should be resizeable.
 * @param style? - A CSSProperties object for styling the side bar.
 * @param title? - A title for the side bar. 
*/
function SideBar({ position = "left", resizeable, style, title, titleStyle, children }: SideBarPropsType): Promise<ReactNode> | ReactNode {
  const [{ width, height }, setDimensions] = useState({
    width: style?.width ?? "40vw",
    height: style?.height ?? (title? "calc(98vh - 1rem)": "98vh")
  }),
    [isResizingWidth, setResizingWidth] = useState(false),
    [isResizingHeight, setResizingHeight] = useState(false),
    sideBarRef = useRef<HTMLDivElement | null>(null),
    initialResizeDataRef = useRef({
      cursorPosition: {
        clientX: -1,
        clientY: -1
      },
      sideBarDimensions: {
        width: 0,
        height: 0
      }
    }),
    isResizingRef = useRef({ isResizingWidth, isResizingHeight }),
    positionRef = useRef(position);
  isResizingRef.current = { isResizingWidth, isResizingHeight };
  positionRef.current = position;
  useScrollBarStyle();

  return (
    <div
      id="anville-side-bar"
      style={{
        ...style,
        borderRadius: position === "left" ? "0 0.4rem 0.4rem 0" : "0.4rem 0 0 0.4rem",
        right: position === "right" ? 0 : "auto",
        left: position === "left" ? 0 : "auto"
      }}>
        {title && <b style={{...titleStyle, maxWidth: width}}>{title}</b>}
      <div
        ref={sideBarRef}
        id="anville-side-bar-child"
        style={{
          width,
          height,
        }}
        onMouseMove={event => {
          if (isResizingRef.current.isResizingWidth) {
            setDimensions(d => ({
              ...d,
              width: initialResizeDataRef.current.sideBarDimensions.width + ((positionRef.current === "left"? 1: -1) * (event.clientX - initialResizeDataRef.current.cursorPosition.clientX))
            }));
          } else if (isResizingRef.current.isResizingHeight) {
            setDimensions(d => ({
              ...d,
              height: initialResizeDataRef.current.sideBarDimensions.height + (event.clientY - initialResizeDataRef.current.cursorPosition.clientY)
            }));
          }
        }}
        onMouseLeave={() => {
          if (isResizingRef.current.isResizingWidth) {
            setResizingWidth(false)
          } else if (isResizingRef.current.isResizingHeight) {
            setResizingHeight(false);
          }
        }}
        onMouseUp={() => {
          if (isResizingRef.current.isResizingWidth) {
            setResizingWidth(false)
          } else if (isResizingRef.current.isResizingHeight) {
            setResizingHeight(false);
          }
        }}
        onTouchMove={event => {
          if (isResizingWidth) {
            setDimensions(d => ({
              ...d,
              width: initialResizeDataRef.current.sideBarDimensions.width + ((positionRef.current === "left"? 1: -1) * (event.touches[0].clientX - initialResizeDataRef.current.cursorPosition.clientX))
            }));
          }
        }}
        onTouchEnd={() => {
          if (isResizingRef.current.isResizingWidth) {
            setResizingWidth(false)
          } else if (isResizingRef.current.isResizingHeight) {
            setResizingHeight(false);
          }
        }}>
        {children}
        {
          resizeable && (<>
            <div
              id="anville-h-resize"
              style={{
                left: position === "right" ? 0 : "auto",
                right: position === "left" ? 0 : "auto",
                cursor: position === "left" ? "e-resize" : "w-resize"
              }}
              onMouseDown={event => {
                initialResizeDataRef.current = {
                  cursorPosition: {
                    clientX: event.clientX,
                    clientY: event.clientY
                  },
                  sideBarDimensions: {
                    height: (sideBarRef.current as { offsetHeight: number }).offsetHeight,
                    width: (sideBarRef.current as { offsetWidth: number }).offsetWidth
                  }
                }
                setResizingWidth(true);
              }}
              onTouchStart={event => {
                initialResizeDataRef.current = {
                  cursorPosition: {
                    clientX: event.touches[0].clientX,
                    clientY: event.touches[0].clientY
                  },
                  sideBarDimensions: {
                    height: (sideBarRef.current as { offsetHeight: number }).offsetHeight,
                    width: (sideBarRef.current as { offsetWidth: number }).offsetWidth
                  }
                }
                setResizingWidth(true);
              }}>
            </div>

            <div
              id="anville-v-resize"
              onMouseDown={event => {
                initialResizeDataRef.current = {
                  cursorPosition: {
                    clientX: event.clientX,
                    clientY: event.clientY
                  },
                  sideBarDimensions: {
                    height: (sideBarRef.current as { offsetHeight: number }).offsetHeight,
                    width: (sideBarRef.current as { offsetWidth: number }).offsetWidth
                  }
                }
                setResizingHeight(true);
              }}
              onTouchStart={event => {
                initialResizeDataRef.current = {
                  cursorPosition: {
                    clientX: event.touches[0].clientX,
                    clientY: event.touches[0].clientY
                  },
                  sideBarDimensions: {
                    height: (sideBarRef.current as { offsetHeight: number }).offsetHeight,
                    width: (sideBarRef.current as { offsetWidth: number }).offsetWidth
                  }
                }
                setResizingHeight(true);
              }}>
            </div>
          </>)
        }
      </div>
    </div>
  )
}

export default SideBar;