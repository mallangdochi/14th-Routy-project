import styled from "@emotion/styled";
import { css } from "@emotion/react";

export const scrollbarStyle = css`
  overflow-y: auto;
  scrollbar-gutter: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
    width: 0;
    height: 0;
  }
`;

export const ScrollbarContainer = styled.div`
  min-height: 0;
  min-width: 0;
  ${scrollbarStyle}
`;
