import { ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight } from "lucide-react";
import * as S from "./PaginationStyle";

export type PaginationProps = {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  ariaLabel?: string;
};

export default function Pagination({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  ariaLabel = "페이지 선택",
}: PaginationProps) {
  const totalPages = Math.ceil(Math.max(0, totalItems) / Math.max(1, pageSize));
  if (totalPages === 0) return null;

  const page = Math.min(totalPages, Math.max(1, currentPage));
  const first = Math.floor((page - 1) / 5) * 5 + 1;
  const pages = Array.from(
    { length: Math.min(5, totalPages - first + 1) },
    (_, index) => first + index,
  );
  const go = (next: number) => {
    if (next >= 1 && next <= totalPages && next !== page) onPageChange(next);
  };

  return (
    <S.Navigation aria-label={ariaLabel}>
      <S.PageButton type="button" aria-label="첫 페이지" disabled={page === 1} onClick={() => go(1)}>
        <ChevronsLeft size={18} aria-hidden="true" />
      </S.PageButton>
      <S.PageButton type="button" aria-label="이전 페이지" disabled={page === 1} onClick={() => go(page - 1)}>
        <ChevronLeft size={18} aria-hidden="true" />
      </S.PageButton>
      {pages.map((number) => (
        <S.PageButton
          key={number}
          type="button"
          $active={page === number}
          aria-label={`${number} 페이지`}
          aria-current={page === number ? "page" : undefined}
          onClick={() => go(number)}
        >
          {number}
        </S.PageButton>
      ))}
      <S.PageButton type="button" aria-label="다음 페이지" disabled={page === totalPages} onClick={() => go(page + 1)}>
        <ChevronRight size={18} aria-hidden="true" />
      </S.PageButton>
      <S.PageButton type="button" aria-label="마지막 페이지" disabled={page === totalPages} onClick={() => go(totalPages)}>
        <ChevronsRight size={18} aria-hidden="true" />
      </S.PageButton>
    </S.Navigation>
  );
}
