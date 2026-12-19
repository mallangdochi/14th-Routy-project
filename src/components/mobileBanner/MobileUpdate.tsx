import { useEffect, useRef } from "react";
import { ArrowLeftRight, Pencil, Plus, Save, Trash2, X } from "lucide-react";

import { MobileProfile, NavStyle, UlStyle, UpdateButton } from "./mobileStyle";
import { useBannerHeight } from "./useBannerHeight";

export type MobileUpdateMode = "edit" | "delete" | "move" | null;

interface MobileUpdateProps {
  selectedMode?: MobileUpdateMode;
  editDisabled?: boolean;
  moveDisabled?: boolean;
  deleteDisabled?: boolean;
  saveDisabled?: boolean;
  busy?: boolean;
  selectedCount?: number;
  moveOptions?: { value: string; label: string }[];
  onEdit: () => void;
  onDelete: () => void;
  onAdd: () => void;
  onMove: () => void;
  onMoveSelect?: (value: string) => void;
  onMoveClose?: () => void;
  onSave: () => void;
}

export default function MobileUpdate({
  selectedMode = null,
  editDisabled = false,
  moveDisabled = false,
  deleteDisabled = false,
  saveDisabled = false,
  busy = false,
  selectedCount = 0,
  moveOptions = [],
  onEdit,
  onDelete,
  onAdd,
  onMove,
  onMoveSelect,
  onMoveClose,
  onSave,
}: MobileUpdateProps) {
  const navRef = useBannerHeight("bottom");
  const moveRef = useRef<HTMLButtonElement>(null);
  const moveOpen = selectedMode === "move" && !moveDisabled && !busy;

  useEffect(() => {
    if (!moveOpen || !onMoveClose) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) {
        onMoveClose();
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onMoveClose();
        moveRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [moveOpen, onMoveClose]);

  return (
    <NavStyle ref={navRef} aria-label="일정 편집 메뉴">
      {moveOpen && onMoveSelect && (
        <div className="mobile-move-menu" id="mobile-schedule-move-menu" role="region" aria-label="이동할 날짜 선택">
          <div className="mobile-move-heading">
            <strong>이동할 날짜 선택</strong>
            <button type="button" aria-label="닫기" onClick={onMoveClose}>
              <X size={20} />
            </button>
          </div>
          <small>선택한 일정 {selectedCount}개</small>
          {moveOptions.map((option) => (
            <button
              className="mobile-move-option"
              key={option.value}
              type="button"
              onClick={() => onMoveSelect(option.value)}
            >
              {option.label}
            </button>
          ))}
          <button className="mobile-move-cancel" type="button" onClick={onMoveClose}>
            취소
          </button>
        </div>
      )}
      <UlStyle>
        <li className="nav-trip">
          <UpdateButton
            id="mobile-schedule-edit"
            type="button"
            disabled={busy || editDisabled}
            aria-pressed={selectedMode === "edit"}
            onClick={onEdit}
          >
            <span className="nav-icon"><Pencil size={23} strokeWidth={1.8} aria-hidden="true" /></span>
            <span className="move-loc">수정</span>
          </UpdateButton>
        </li>
        <li className="nav-saved">
          <UpdateButton
            ref={moveRef}
            type="button"
            disabled={busy || moveDisabled}
            aria-expanded={moveOpen}
            aria-controls={moveOpen ? "mobile-schedule-move-menu" : undefined}
            onClick={onMove}
          >
            <span className="nav-icon"><ArrowLeftRight size={23} strokeWidth={1.8} aria-hidden="true" /></span>
            <span className="move-loc">이동</span>
          </UpdateButton>
        </li>
        <li className="nav-add">
          <button className="new-trip-link" type="button" aria-label="새 장소 추가" disabled={busy} onClick={onAdd}>
            <MobileProfile className="profile-container">
              <Plus size={25} strokeWidth={3} aria-hidden="true" />
            </MobileProfile>
          </button>
        </li>
        <li className="nav-search">
          <UpdateButton
            className="delete-action"
            type="button"
            disabled={busy || deleteDisabled}
            aria-pressed={selectedMode === "delete"}
            onClick={onDelete}
          >
            <span className="nav-icon"><Trash2 size={23} strokeWidth={1.8} aria-hidden="true" /></span>
            <span className="move-loc">삭제</span>
          </UpdateButton>
        </li>
        <li className="nav-profile">
          <UpdateButton type="button" disabled={busy || saveDisabled} onClick={onSave}>
            <span className="nav-icon"><Save size={23} strokeWidth={1.8} aria-hidden="true" /></span>
            <span className="move-loc">저장</span>
          </UpdateButton>
        </li>
      </UlStyle>
    </NavStyle>
  );
}
