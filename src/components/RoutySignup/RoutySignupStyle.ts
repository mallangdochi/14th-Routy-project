import styled from "@emotion/styled";

const teal = "var(--color-primary)";
const tealLight = "var(--color-primary)";
const paper = "#FFFEFA";
const border = "#DCE5E6";
const muted = "#778D90";
const success = "var(--color-status-success)";
const error = "var(--color-status-error)";

const tablet = "@media (min-width: 768px) and (max-width: 1199px)";
const tabletControlHeight = "calc(var(--space-10) + var(--space-1))";

// 노트북(가로 1200px 이상, 세로가 낮은 화면): 여권 페이지 높이가 줄어들어
// 스크롤이 생기지 않도록 글자·입력칸·간격을 한 단계씩 줄입니다.
const laptop = "@media (min-width: 1200px) and (max-height: 900px)";
const laptopShort = "@media (min-width: 1200px) and (max-height: 600px)";
const laptopControlHeight = "42px";
const laptopShortControlHeight = "38px";

const laptopPage = {
  padding: "var(--space-6) var(--space-8) var(--space-5)",
  scrollbarWidth: "none",
  "&::-webkit-scrollbar": { display: "none" },
} as const;

const laptopShortPage = {
  padding: "var(--space-4) var(--space-6) var(--space-4)",
} as const;

const tabletPage = {
  minHeight: 0,
  padding: "var(--space-4) var(--page-padding)",
  scrollbarWidth: "none",
  "&::-webkit-scrollbar": { display: "none" },
} as const;

export const SignupToastBox = styled.div({
  position: "fixed",
  left: "50%",
  bottom: "var(--space-8)",
  transform: "translateX(-50%)",
  zIndex: 10000,
  display: "flex",
  alignItems: "center",
  gap: "var(--space-2)",
  width: "max-content",
  maxWidth: "min(480px, calc(100vw - 32px))",
  boxSizing: "border-box",
  padding: "var(--space-3) var(--space-4)",
  borderRadius: "var(--radius-lg)",
  border: "1px solid #E2E6E9",
  backgroundColor: "#FFF",
  color: "#0D3E41",
  boxShadow: "0 8px 28px rgba(13, 62, 65, 0.14)",
  font: "var(--font-body)",
  overflowWrap: "anywhere",

  "& > svg": {
    flexShrink: 0,
  },

  "@media (max-width: 767px)": {
    bottom: "calc(20px + env(safe-area-inset-bottom, 0px))",
    padding: "var(--space-3) var(--page-padding)",
  },
});

// 레이아웃 박스를 추가하지 않고 양쪽 페이지를 하나의 폼으로 묶습니다.
export const SignupForm = styled.form({
  display: "contents",
});

// 회원가입 왼쪽 페이지 (회전하는 종이 뒷면에 표시)
export const LeftContent = styled.div({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100%",
  padding: "var(--space-10) var(--space-8) var(--space-8)",
  backgroundColor: paper,
  color: teal,
  overflowY: "auto",
  scrollbarWidth: "thin",
  [tablet]: tabletPage,
  [laptop]: laptopPage,
  [laptopShort]: laptopShortPage,
  "& .picker-trigger": {
    minHeight: "48px",
    height: "48px",
    borderRadius: "var(--radius-md)",
    font: "var(--font-body)",
    [tablet]: {
      minHeight: tabletControlHeight,
      height: tabletControlHeight,
    },
    [laptop]: {
      minHeight: laptopControlHeight,
      height: laptopControlHeight,
      fontSize: "15px",
    },
    [laptopShort]: {
      minHeight: laptopShortControlHeight,
      height: laptopShortControlHeight,
      fontSize: "14px",
    },
  },
});

// 회원가입 오른쪽 페이지
export const RightContent = styled.div({
  width: "100%",
  height: "100%",
  padding: "var(--space-10) var(--space-8) var(--space-8)",
  backgroundColor: paper,
  color: teal,
  overflowY: "auto",
  scrollbarWidth: "thin",
  [tablet]: tabletPage,
  [laptop]: laptopPage,
  [laptopShort]: laptopShortPage,
});

export const Header = styled.header({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "var(--space-4)",
  marginBottom: "var(--space-6)",
  minHeight: "56px",
  [tablet]: {
    minHeight: "40px",
    marginBottom: "var(--space-3)",
  },
  [laptop]: { minHeight: "44px", marginBottom: "var(--space-4)" },
  [laptopShort]: { minHeight: "36px", marginBottom: "var(--space-3)" },
});

export const BrandLogo = styled.img({
  display: "block",
  width: "144px",
  maxWidth: "50%",
  height: "auto",
  objectFit: "contain",
  filter: "none",
  [tablet]: { width: "104px" },
  [laptop]: { width: "120px" },
  [laptopShort]: { width: "104px" },
});

export const PageTitle = styled.h1({
  margin: 0,
  color: teal,
  font: "var(--font-title)",
  whiteSpace: "nowrap",
  [laptop]: { fontSize: "28px" },
  [laptopShort]: { fontSize: "24px" },
});

export const Fields = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-5)",
  width: "100%",
  [tablet]: {
    gap: "var(--space-3)",
  },
  [laptop]: { gap: "var(--space-3)" },
  [laptopShort]: { gap: "var(--space-2)" },
});

export const Field = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-2)",
  minWidth: 0,
  [tablet]: {
    gap: "var(--space-1)",
  },
  [laptop]: { gap: "6px" },
  [laptopShort]: { gap: "var(--space-1)" },
});

export const FieldPair = styled.div({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
  gap: "var(--space-4)",
  [tablet]: { gap: "var(--space-2)" },
});

export const FieldLabel = styled.label({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  columnGap: "var(--space-2)",
  rowGap: "var(--space-1)",
  color: teal,
  font: "var(--font-minititle)",
  [laptop]: { fontSize: "15px" },
  [laptopShort]: { fontSize: "14px" },
});

export const EnglishLabel = styled.span({
  color: tealLight,
  font: "var(--font-caption)",
  [laptopShort]: { fontSize: "12px" },
});

export const Input = styled.input({
  display: "block",
  width: "100%",
  minWidth: 0,
  height: "48px",
  padding: "0 14px",
  border: `1px solid ${border}`,
  borderRadius: "var(--radius-md)",
  backgroundColor: "#FFFFFF",
  color: "#243F44",
  font: "var(--font-body)",
  fontSize: "max(16px, 1rem)",
  outline: "none",
  transition: "border-color 180ms ease, box-shadow 180ms ease",
  "&::placeholder": {
    color: "#9FA9AB",
  },
  [tablet]: {
    height: tabletControlHeight,
    paddingInline: "var(--space-2)",
    "&::placeholder": { font: "var(--font-body)", textOverflow: "ellipsis" },
  },
  [laptop]: { height: laptopControlHeight, fontSize: "15px" },
  [laptopShort]: { height: laptopShortControlHeight, fontSize: "14px" },
  "&:focus": {
    borderColor: tealLight,
    boxShadow: "0 0 0 3px rgba(10,98,106,0.1)",
  },
  "&:disabled": {
    backgroundColor: "#F4F5F4",
    color: muted,
    cursor: "not-allowed",
  },
  "&[type='date']": { colorScheme: "light" },
});

export const InputGroup = styled.div({
  display: "flex",
  alignItems: "stretch",
  gap: "var(--space-2)",
  width: "100%",
  minWidth: 0,
  input: { flex: 1, minWidth: 0 },
});

export const SmallButton = styled.button({
  display: "inline-flex",
  justifyContent: "center",
  alignItems: "center",
  flexShrink: 0,
  minWidth: "96px",
  height: "48px",
  padding: "0 12px",
  border: "none",
  borderRadius: "var(--radius-md)",
  backgroundColor: teal,
  color: "#FFFFFF",
  font: "var(--font-button)",
  whiteSpace: "nowrap",
  cursor: "pointer",
  [tablet]: {
    minWidth: 0,
    height: tabletControlHeight,
    paddingInline: "var(--space-3)",
  },
  [laptop]: { height: laptopControlHeight, minWidth: "88px", fontSize: "15px" },
  [laptopShort]: { height: laptopShortControlHeight, fontSize: "14px" },
  "&:hover:not(:disabled)": { backgroundColor: tealLight },
  "&:disabled": { opacity: 0.6, cursor: "not-allowed" },
});

export const PasswordInput = styled.div({
  position: "relative",
  width: "100%",
  input: { paddingRight: "52px" },
  [tablet]: { input: { paddingRight: "var(--space-12)" } },
});

export const EyeButton = styled.button({
  position: "absolute",
  top: "50%",
  right: "var(--space-1)",
  transform: "translateY(-50%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "44px",
  height: "44px",
  padding: 0,
  border: "none",
  backgroundColor: "transparent",
  color: muted,
  cursor: "pointer",
  svg: { width: "var(--icon-md)", height: "var(--icon-md)" },
  "&:disabled": { cursor: "not-allowed" },
});

export const StatusText = styled.p({
  display: "flex",
  alignItems: "flex-start",
  gap: "var(--space-2)",
  margin: "2px 0 0",
  color: error,
  font: "var(--font-caption)",
  [laptopShort]: { fontSize: "12px" },
  "&[data-valid='true']": { color: success },
  svg: {
    flexShrink: 0,
    width: "18px",
    height: "18px",
    marginTop: "2px",
  },
});

export const TermsSection = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
  paddingTop: "var(--space-4)",
  borderTop: "1px solid #E6ECEA",
  [tablet]: {
    gap: "var(--space-2)",
    paddingTop: "var(--space-2)",
  },
  [laptop]: { gap: "var(--space-2)", paddingTop: "var(--space-3)" },
  [laptopShort]: { gap: "6px", paddingTop: "var(--space-2)" },
});

export const CheckRow = styled.label({
  display: "flex",
  alignItems: "flex-start",
  gap: "var(--space-2)",
  color: "#627779",
  font: "var(--font-body)",
  cursor: "pointer",
  input: {
    flexShrink: 0,
    width: "18px",
    height: "18px",
    margin: "2px 0 0",
    accentColor: teal,
    cursor: "pointer",
  },
  "&[data-all='true']": {
    color: teal,
    font: "var(--font-minititle)",
    marginBottom: "var(--space-1)",
  },
  [laptop]: { fontSize: "14px", lineHeight: 1.5 },
  [laptopShort]: { fontSize: "13px", lineHeight: 1.45 },
});

export const SubmitButton = styled.button({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  minHeight: "48px",
  padding: "10px 20px",
  border: "none",
  borderRadius: "var(--radius-md)",
  background: `linear-gradient(100deg, ${teal}, var(--color-primary))`,
  color: "#FFFFFF",
  font: "var(--font-button)",
  cursor: "pointer",
  [tablet]: { minHeight: tabletControlHeight },
  [laptop]: { minHeight: "44px", padding: "8px 20px", fontSize: "15px" },
  [laptopShort]: { minHeight: "40px" },
  "&:hover:not(:disabled)": { filter: "brightness(1.08)" },
  "&:disabled": { opacity: 0.6, cursor: "not-allowed" },
});

export const Message = styled.p({
  margin: 0,
  color: error,
  font: "var(--font-caption)",
});

export const PageFooter = styled.footer({
  display: "flex",
  alignItems: "flex-end",
  flex: 1,
  marginTop: "var(--space-6)",
  [tablet]: {
    marginTop: "var(--space-3)",
  },
  [laptop]: { marginTop: "var(--space-4)" },
  [laptopShort]: { marginTop: "var(--space-2)" },
});

export const BackButton = styled.button({
  display: "inline-flex",
  alignItems: "center",
  gap: "var(--space-2)",
  padding: "5px 0",
  border: "none",
  backgroundColor: "transparent",
  color: teal,
  font: "var(--font-button)",
  cursor: "pointer",
  svg: { width: "20px", height: "20px" },
  "&:hover:not(:disabled)": { textDecoration: "underline" },
  "&:disabled": { opacity: 0.6, cursor: "not-allowed" },
});
