## side-bar
A package defining a resizeable side-bar that accepts children.  
***To test, run `npm run dev`***  
All props are optional hence at its simplest it can be used with no props. The SideBar's props type is as follows:
```typescript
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
```
The title is the title of the SideBar, the titleStyle allows a consumer to modify the title's style, the style allows for styling of the SideBar, the resizeable attribute shows whether or not the SideBar should be resizeable, the position allows for positioning of the SideBar, whether left or right.