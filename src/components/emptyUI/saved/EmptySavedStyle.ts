import styled from "@emotion/styled";

export const EmptySavedStyle = styled.main({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: "var(--space-4, 16px)",

  "& .mascot-wrapper": {
    width: " var(--search-empty-image-size)",
    maxWidth: "100%",
    aspectRatio: "1 / 1",
  },
  "& .info": {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    "& h2": {
      font: "var(--font-subtitle)",
      letterSpacing: "var(--letter-spacing-default, 0)",
      color: "var(--color-primary)",
    },
    "& .desc": {
      display: "flex",
      gap: "var(--space-4, 16px)",
      alignItems: "center",
    },
    "& p": {
      color: "#75899C",
      font: "var(--font-body)",
      textAlign: "center",
      overflowWrap: "anywhere",
    },
  },
  "& .move-search": {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,

    height: 44,
    width: 240,
    maxWidth: "100%",

    padding: "10px 30px",

    borderRadius: 12,

    backgroundColor: "var(--color-primary)",
    color: "#fff",
    font: "var(--font-button)",

    transition: "background-color 0.3s ease",
    "&:hover": {},
  },

  "@media (max-width:390px)": {
    "& .info": {
      "& .desc": {
        flexDirection: "column",
        gap: 0,
      },
    },
  },
});
