import styled from "@emotion/styled";
import { dropdownAnimation, modalAnimation } from "../../styles/animation";

/** Keeps a reserved map viewport above the details rather than covering the route. */
export const MapDock = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
  background: #f9fcfa;
`;
export const MapViewport = styled.div`
  position: relative;
  flex: 1 1 auto;
  min-height: 165px;
  min-width: 0;
  overflow: hidden;
`;
export const HoverHint = styled.div`
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 18;
  width: max-content;
  max-width: min(255px, calc(100% - 24px));
  padding: 9px var(--space-3);
  display: flex;
  flex-direction: column;
  gap: 3px;
  border: 1px solid #dce5e6;
  border-radius: var(--radius-md);
  background: rgba(255, 254, 250, .98);
  box-shadow: 0 3px 14px rgba(3, 40, 46, .15);
  pointer-events: none;
  color: var(--color-primary);
  font-size: var(--font-size-body);
  line-height: 1.4;
  strong { font-weight: 700; }
  span { color: #44636b; }
`;
export const ModePicker = styled.div`
  position: absolute;
  right: 12px;
  top: 12px;
  z-index: 8;
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  max-width: calc(100% - 24px);
  padding: 5px;
  background: rgba(255, 255, 255, .96);
  border: 1px solid #dce5e6;
  border-radius: var(--radius-lg);
  box-shadow: 0 3px 12px rgba(3, 40, 46, .12);
  @media (max-width: 1199px) {
    top: auto;
    bottom: 62px;
    right: 8px;
    left: 8px;
    justify-content: center;
  }
`;
export const ModeButton = styled.button<{ $active: boolean }>`
  border: 0;
  padding: 7px 9px;
  border-radius: var(--radius-md);
  font: inherit;
  font-size: var(--font-size-body);
  line-height: 1.3;
  cursor: pointer;
  color: ${({ $active }) => ($active ? "white" : "var(--color-primary)")};
  background: ${({ $active }) => ($active ? "var(--color-primary)" : "transparent")};
  &:focus-visible { outline: 2px solid #26A89B; outline-offset: 2px; }
`;
export const DetailPanel = styled.section<{ $touch: boolean; $expanded: boolean }>`
  position: relative;
  z-index: 3;
  flex: 0 0 auto;
  width: 100%;
  max-height: ${({ $touch, $expanded }) => $touch ? ($expanded ? "46%" : "132px") : "46%"};
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  color: var(--color-primary);
  background: #fffefa;
  border-top: 1px solid #dce5e6;
  box-shadow: 0 -2px 8px rgba(0,0,0,.06);
  pointer-events: auto;
  @media (max-width: 767px) {
    max-height: ${({ $expanded }) => $expanded ? "48%" : "132px"};
  }
`;
export const DrawerHandle = styled.div`
  width: 38px;
  height: 5px;
  margin: var(--space-2) auto 0;
  border-radius: var(--radius-full);
  background: #bfcecc;
`;
export const DetailHeader = styled.div`
  padding: 11px 14px;
  display: flex;
  align-items: center;
  gap: var(--space-2);
`;
export const TitleButton = styled.button`
  flex: 1;
  min-width: 0;
  display: grid;
  grid-template-columns: minmax(0,1fr) auto;
  gap: 3px 10px;
  text-align: left;
  align-items: center;
  background: transparent;
  color: inherit;
  border: 0;
  cursor: pointer;
  font: inherit;
  font-size: var(--font-size-subtitle);
  font-weight: 700;
  strong {
    grid-column: 1;
    overflow-wrap: anywhere;
    line-height: 1.45;
  }
  span:not(:last-child) {
    grid-column: 1;
    color: #44636b;
    font-weight: 500;
    font-size: var(--font-size-body);
  }
  &:focus-visible { outline: 2px solid #26a89b; outline-offset: 2px; }
`;
export const ExpandIndicator = styled.span`
  grid-row: 1 / 3;
  grid-column: 2;
  color: #44636b;
  font-size: 22px;
`;
export const CloseButton = styled.button`
  flex-shrink: 0;
  width: 38px;
  height: 38px;
  background: transparent;
  border: 0;
  border-radius: var(--radius-md);
  font: inherit;
  font-size: 24px;
  cursor: pointer;
  color: #42606a;
  &:focus-visible { outline: 2px solid #26a89b; outline-offset: 2px; }
`;
export const DetailBody = styled.div`
  padding: 0 14px var(--space-4);
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: var(--font-size-body);
  line-height: 1.5;
  > div:not(:last-child) { display: flex; gap: 12px; justify-content: space-between; }
  > div strong { flex-shrink: 0; }
  > div span { text-align: right; overflow-wrap: anywhere; }
`;
export const Description = styled.p`
  margin: var(--space-1) 0;
  line-height: 1.5;
  font-size: var(--font-size-body);
`;
export const Disclaimer = styled.small`
  font-size: var(--font-size-body);
  color: #778d90;
`;
export const ExternalLink = styled.a`
  text-decoration: underline;
  color: var(--color-primary);
  font-weight: 600;
  font-size: var(--font-size-body);
`;

/** Only the unified place/next-leg overlay uses these styles. MapViewport remains full height. */
export const PlaceRoutePopup = styled.section`
  position: absolute;
  right: 14px;
  top: 50%;
  translate: 0 -50%;
  z-index: 32;
  box-sizing: border-box;
  width: min(320px, 44%);
  height: auto;
  padding: 16px;
  border: 1px solid #DCE6E3;
  border-radius: 14px;
  background: #fff;
  color: #0D3E41;
  box-shadow: 0 6px 20px rgba(13,62,65,.16);
  font-size: 14px;
  line-height: 1.5;
  pointer-events: auto;
  overflow-wrap: anywhere;

  .place-route-handle { display: none; }
  .place-route-heading { display: flex; gap: 8px; align-items: flex-start; }
  .place-route-order {
    display: inline-flex; align-items: center; justify-content: center;
    width: 25px; height: 25px; flex: 0 0 25px;
    border-radius: 50%; background: #EB654B; color: #fff; font-weight: 700;
  }
  .place-route-title { flex: 1; min-width: 0; font-size: 16px; line-height: 1.45; font-weight: 700; }
  .place-route-close {
    display: inline-flex; align-items: center; justify-content: center;
    width: 28px; height: 28px; flex: 0 0 28px;
    border: 0; border-radius: 6px; background: transparent;
    color: #0D3E41; cursor: pointer; padding: 0;
  }
  .place-route-close:focus-visible { outline: 2px solid #527F79; outline-offset: 2px; }
  .place-route-meta { display: grid; gap: 6px; margin-top: 10px; color: #596D75; }
  .place-route-meta > div { display: flex; align-items: flex-start; gap: 7px; }
  .place-route-meta svg { width: 16px; height: 16px; flex-shrink: 0; margin-top: 2px; }
  .place-route-meta strong { color: #0D3E41; }
  .place-route-description {
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
    font-size: 12px; color: #596D75;
  }
  .place-route-leg { border-top: 1px solid #E2E6E9; margin-top: 12px; padding-top: 12px; }
  .place-route-leg-head { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; margin-bottom: 8px; }
  .place-route-leg-number { flex: 0 0 auto; padding: 3px 7px; border-radius: 6px; color: #C84F38; background: #FFF0EB; font-weight: 700; font-size: 12px; white-space: nowrap; }
  .place-route-destination { flex: 1; min-width: 0; font-size: 14px; font-weight: 700; }
  .place-route-transport { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; color: #31565A; }
  .place-route-transport svg { flex-shrink: 0; width: 17px; height: 17px; }
  .place-route-transport-icons { display: inline-flex; align-items: center; gap: 3px; flex-shrink: 0; }
  .place-route-transport-inline { display: none; }
  .place-route-rows { margin: 0; display: grid; gap: 7px; }
  .place-route-rows > div { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: start; gap: 8px; }
  .place-route-rows dt { margin: 0; color: #31565A; }
  .place-route-rows dd { margin: 0; font-weight: 700; text-align: right; }
  .place-route-note { font-size: 12px; line-height: 1.45; margin-top: 10px; padding-top: 8px; border-top: 1px solid #E2E6E9; color: #596D75; }

  /* Full-width map-local popup, with the same typography and transport layout. */
  &[data-bottom-placement="true"], &[data-top-placement="true"] {
    left: 10px;
    right: 10px;
    translate: none;
    transform: none;
    width: auto;
    max-width: none;
    padding: 12px;
    font-size: 13px;
    .place-route-title { font-size: 15px; }
    .place-route-destination { font-size: 13px; }
    .place-route-meta { gap: 5px; }
    .place-route-leg { margin-top: 10px; padding-top: 10px; }
    .place-route-leg-head { flex-wrap: nowrap; }
    .place-route-transport-inline { display: inline-flex; flex: 0 0 auto; margin: 0 0 0 auto; text-align: right; max-width: 43%; font-size: 13px; }
    .place-route-transport-below { display: none; }
    .place-route-rows { gap: 5px; }
  }
  &[data-bottom-placement="true"] {
    top: auto;
    bottom: 30px; /* Keep the native Kakao copyright and scale visible. */
  }
  &[data-top-placement="true"] {
    top: var(--routy-schedule-popup-top, 64px); /* Route-relative, below the toolbar. */
    bottom: auto;
  }
  @media (max-width: 767px) {
    position: fixed;
    top: auto; right: 0; left: 0; bottom: 0;
    z-index: 1000;
    translate: none;
    transform: none; width: 100%; max-width: none;
    border: 0; border-radius: 22px 22px 0 0;
    padding: 13px max(20px, env(safe-area-inset-right, 0px))
      calc(22px + env(safe-area-inset-bottom, 0px))
      max(20px, env(safe-area-inset-left, 0px));
    box-shadow: 0 -5px 18px rgba(13,62,65,.16);
    .place-route-handle {
      display: block; margin: 0 auto 14px;
      width: 36px; height: 4px; border-radius: 999px; background: #D7DEDB;
    }
    .place-route-title { font-size: 17px; }
    .place-route-leg-head { flex-wrap: nowrap; }
    .place-route-transport-inline { display: inline-flex; flex: 0 0 auto; margin: 0 0 0 auto; text-align: right; max-width: 43%; font-size: 13px; }
    .place-route-transport-below { display: none; }
    .place-route-rows { gap: 9px; }
  }

  /* Reuse the application's enter/exit animation, including its mobile sheet
     slide-up/slide-down and reduced-motion rules. */
  ${modalAnimation}
  &[data-top-placement="true"] {
    ${dropdownAnimation}
  }
`;
