import styled from "@emotion/styled";

export const Panel = styled.section`
  background: #fffefa;
  border: 1px solid #dce5e6;
  border-radius: var(--radius-lg);
  padding: var(--space-5);
  margin: var(--space-5) 0;
  color: var(--color-primary);
  font-size: var(--font-size-body);
`;
export const Heading = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex-wrap: wrap;
  margin-bottom: 14px;
  strong {
    font-size: 19px;
  }
  span {
    color: #778d90;
    font-size: var(--font-size-body);
  }
`;
export const Modes = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-bottom: var(--space-4);
`;
export const ModeButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  justify-content: center;
  padding: 9px 13px;
  font-size: var(--font-size-body);
  font-weight: 600;
  cursor: pointer;
  border: 1px solid ${({ $active }) => ($active ? "var(--color-primary)" : "#dce5e6")};
  background: ${({ $active }) => ($active ? "var(--color-primary)" : "white")};
  color: ${({ $active }) => ($active ? "#fff" : "var(--color-primary)")};
  border-radius: var(--radius-md);
  &:focus-visible {
    outline: 3px solid #83bbc1;
    outline-offset: 2px;
  }
`;
export const Total = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-5);
  align-items: center;
  padding: var(--space-3) 14px;
  border-radius: var(--radius-md);
  background: var(--color-surface-mint);
  font-size: var(--font-size-subtitle);
  font-weight: 700;
  small {
    font-size: var(--font-size-body);
    font-weight: 400;
    color: var(--color-text-secondary);
  }
`;
export const Legs = styled.div`
  display: grid;
  gap: var(--space-2);
  margin-top: var(--space-3);
`;
export const Leg = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-3);
  padding: 11px var(--space-2);
  border-bottom: 1px solid #e9eeef;
  @media (max-width: 767px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;
export const LegName = styled.div`
  display: grid;
  gap: var(--space-1);
  min-width: 0;
  strong {
    font-size: var(--font-size-body);
    overflow-wrap: anywhere;
  }
  span {
    color: #778d90;
    font-size: var(--font-size-body);
  }
`;
export const Metric = styled.span`
  color: var(--color-primary);
  font-weight: 700;
  font-size: var(--font-size-body);
  a {
    color: var(--color-primary);
    margin-left: 10px;
    font-size: var(--font-size-body);
  }
`;
export const Notice = styled.p`
  color: #778d90;
  font-size: var(--font-size-body);
  line-height: 1.5;
  margin: 10px 0 0;
`;
