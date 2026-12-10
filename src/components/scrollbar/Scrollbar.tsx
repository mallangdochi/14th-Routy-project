import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { ScrollbarContainer } from "./ScrollbarStyle";

export type ScrollbarProps = ComponentPropsWithoutRef<"div">;

const Scrollbar = forwardRef<HTMLDivElement, ScrollbarProps>(
  ({ children, ...props }, ref) => (
    <ScrollbarContainer ref={ref} {...props}>
      {children}
    </ScrollbarContainer>
  ),
);

Scrollbar.displayName = "Scrollbar";

export default Scrollbar;
