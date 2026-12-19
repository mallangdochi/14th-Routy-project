import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { createPortal } from "react-dom";
import {
  Bell,
  CalendarDays,
  CircleAlert,
  Database,
  Mail,
  MapPin,
  Megaphone,
} from "lucide-react";
import {
  browserPushChangedEvent,
  disableBrowserPush,
  enableBrowserPush,
  isBrowserPushConnected,
} from "../../api/browserPush";
import { clearRoutyTemporaryData } from "../../api/mypage";
import * as S from "./settingsStyle";
import { requestCurrentLocation } from "../../utils/locationService";

export type SettingsData = {
  inviteNotifications: boolean;
  itineraryNotifications: boolean;
  tripStartNotifications: boolean;
  locationServiceAllowed: boolean;
  marketingAllowed: boolean;
};

type SettingsProps = {
  savedSettings: SettingsData;
  onSave: (settings: SettingsData) => void;
  saving?: boolean;
  onTemporaryDataResult: (success: boolean) => void;
};

type BrowserNotificationPermission =
  | NotificationPermission
  | "unsupported"
  | "insecure";

function getBrowserNotificationPermission(): BrowserNotificationPermission {
  if (typeof window === "undefined") return "unsupported";
  if (!("Notification" in window)) return "unsupported";
  if (!window.isSecureContext) return "insecure";
  return Notification.permission;
}

export default function Settings({
  savedSettings,
  onSave,
  saving = false,
  onTemporaryDataResult,
}: SettingsProps) {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash !== "#notifications") return;

    const section = document.getElementById("notifications");
    if (!section) return;

    const stickyHeaderOffset = window.matchMedia("(max-width: 760px)").matches
      ? 84
      : 20;
    const scrollContainer = section.closest<HTMLElement>("[data-mypage-scroll]");

    if (scrollContainer) {
      const targetTop =
        section.getBoundingClientRect().top -
        scrollContainer.getBoundingClientRect().top -
        scrollContainer.clientTop +
        scrollContainer.scrollTop -
        20;

      scrollContainer.scrollTo({
        top: Math.max(0, targetTop),
        behavior: "smooth",
      });
      return;
    }

    const targetTop =
      section.getBoundingClientRect().top + window.scrollY - stickyHeaderOffset;

    window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
  }, [hash]);

  const [draft, setDraft] = useState<SettingsData>(savedSettings);
  const [notificationPermission, setNotificationPermission] =
    useState<BrowserNotificationPermission>(getBrowserNotificationPermission);
  const [requestingPermission, setRequestingPermission] = useState(false);
  const [pushConnected, setPushConnected] = useState(false);
  const [checkingPush, setCheckingPush] = useState(true);
  const [permissionMessage, setPermissionMessage] = useState("");
  const [locationMessage, setLocationMessage] = useState("");
  const [locating, setLocating] = useState(false);
  const [isClearDialogOpen, setIsClearDialogOpen] = useState(false);
  const [clearing, setClearing] = useState(false);

  useEffect(() => {
    let active = true;
    let version = 0;

    const refresh = async () => {
      const current = ++version;

      try {
        const connected = await isBrowserPushConnected();

        if (active && current === version) {
          setPushConnected(connected);
          setNotificationPermission(getBrowserNotificationPermission());
        }
      } catch {
        if (active && current === version) {
          setPermissionMessage(
            "알림 연결 상태를 확인하지 못했어요. 다시 시도해주세요.",
          );
        }
      } finally {
        if (active && current === version) {
          setCheckingPush(false);
        }
      }
    };

    const onStorage = (event: StorageEvent) => {
      if (event.key === "routy:browser-push-disabled" || event.key === null) {
        void refresh();
      }
    };

    void refresh();

    window.addEventListener("focus", refresh);
    window.addEventListener(browserPushChangedEvent, refresh);
    window.addEventListener("storage", onStorage);

    return () => {
      active = false;
      window.removeEventListener("focus", refresh);
      window.removeEventListener(browserPushChangedEvent, refresh);
      window.removeEventListener("storage", onStorage);
    };
  }, []);
  const hasChanges = (Object.keys(draft) as (keyof SettingsData)[]).some(
    (key) => draft[key] !== savedSettings[key],
  );

  const setBooleanSetting = (
    key:
      | "inviteNotifications"
      | "itineraryNotifications"
      | "tripStartNotifications"
      | "locationServiceAllowed"
      | "marketingAllowed",
    value: boolean,
  ) => {
    setDraft((previous) => ({ ...previous, [key]: value }));
  };

  const handleLocationAllow = async () => {
    setLocating(true);
    setLocationMessage("");
    try {
      const { accuracy } = await requestCurrentLocation();
      setBooleanSetting("locationServiceAllowed", true);
      setLocationMessage(
        `현재 위치가 확인되었습니다 (대략 ±${Math.round(accuracy)}m). 설정을 저장하면 지도에서 내 주변 장소를 추천받을 수 있어요.`,
      );
    } catch (reason: unknown) {
      setBooleanSetting("locationServiceAllowed", false);
      setLocationMessage(
        reason instanceof Error
          ? reason.message
          : "위치를 확인하지 못했습니다.",
      );
    } finally {
      setLocating(false);
    }
  };

  const handleLocationDisallow = () => {
    setBooleanSetting("locationServiceAllowed", false);
    setLocationMessage("위치서비스를 끄려면 설정을 저장해 주세요.");
  };

  const requestBrowserNotifications = async () => {
    if (requestingPermission || checkingPush) return;
    if (pushConnected) {
      setRequestingPermission(true);
      setPermissionMessage("");
      try {
        await disableBrowserPush();
        setPushConnected(false);
        setPermissionMessage("이 브라우저의 푸시 알림을 해제했어요.");
      } catch (reason: unknown) {
        setPermissionMessage(
          reason instanceof Error
            ? reason.message
            : "알림을 해제하지 못했어요. 다시 시도해주세요.",
        );
      } finally {
        setRequestingPermission(false);
      }
      return;
    }
    const current = getBrowserNotificationPermission();
    setNotificationPermission(current);

    if (current !== "default" && current !== "granted") {
      setPermissionMessage(
        current === "denied"
          ? "브라우저의 사이트 설정에서 알림 권한을 변경해 주세요."
          : "이 환경에서는 알림 권한을 요청할 수 없어요.",
      );
      return;
    }

    setRequestingPermission(true);
    setPermissionMessage("");

    try {
      const next = await enableBrowserPush();
      setNotificationPermission(next);
      setPushConnected(next === "granted");
      setPermissionMessage(
        next === "granted"
          ? "이 브라우저에서 푸시 알림을 받을 수 있어요."
          : "알림을 받으려면 브라우저에서 권한을 허용해 주세요.",
      );
    } catch (reason: unknown) {
      setPermissionMessage(
        reason instanceof Error
          ? reason.message
          : "알림 연결 중 문제가 발생했어요.",
      );
    } finally {
      setRequestingPermission(false);
    }
  };

  const clearTemporaryData = async () => {
    if (clearing) return;
    setClearing(true);
    try {
      await clearRoutyTemporaryData();
      onTemporaryDataResult(true);
    } catch {
      onTemporaryDataResult(false);
    }

    setClearing(false);
    setIsClearDialogOpen(false);
  };

  return (
    <>
      <S.SettingsContent $hasChanges={hasChanges}>
        <S.SettingsPageHeader>
          <S.SettingsHeading>
            <S.SettingsPageTitle>설정</S.SettingsPageTitle>
            <S.SettingsPageDescription>
              나에게 맞는 이용 환경을 설정해요.
            </S.SettingsPageDescription>
          </S.SettingsHeading>
        </S.SettingsPageHeader>

        <S.SettingsCard id="notifications">
          <S.SettingsCardTitle>알림 설정</S.SettingsCardTitle>

          <S.SettingRow>
            <S.RowIcon aria-hidden="true">
              <Mail />
            </S.RowIcon>
            <S.SettingText>
              <S.SettingName>
                {/* 여행 초대 알림 */}
                여행 참여 요청 알림
              </S.SettingName>
              <S.SettingDescription>
                {/* 여행 초대가 도착하면 알려드려요. */}내 여행에 참여 요청이
                도착하면 알려드려요.
              </S.SettingDescription>
            </S.SettingText>
            <S.ToggleButton
              type="button"
              role="switch"
              $checked={draft.inviteNotifications}
              aria-checked={draft.inviteNotifications}
              aria-label="여행 초대 알림"
              onClick={() =>
                setBooleanSetting(
                  "inviteNotifications",
                  !draft.inviteNotifications,
                )
              }
            />
          </S.SettingRow>

          <S.SettingDivider />

          <S.SettingRow>
            <S.RowIcon aria-hidden="true">
              <CalendarDays />
            </S.RowIcon>
            <S.SettingText>
              <S.SettingName>일정 변경 알림</S.SettingName>
              <S.SettingDescription>
                함께하는 여행의 일정 변경을 알려드려요.
              </S.SettingDescription>
            </S.SettingText>
            <S.ToggleButton
              type="button"
              role="switch"
              $checked={draft.itineraryNotifications}
              aria-checked={draft.itineraryNotifications}
              aria-label="일정 변경 알림"
              onClick={() =>
                setBooleanSetting(
                  "itineraryNotifications",
                  !draft.itineraryNotifications,
                )
              }
            />
          </S.SettingRow>

          <S.SettingDivider />

          <S.SettingRow>
            <S.RowIcon aria-hidden="true">
              <Bell />
            </S.RowIcon>
            <S.SettingText>
              <S.SettingName>여행 시작 알림</S.SettingName>
              <S.SettingDescription>
                여행 시작 전 알림을 받아요.
              </S.SettingDescription>
            </S.SettingText>
            <S.ToggleButton
              type="button"
              role="switch"
              $checked={draft.tripStartNotifications}
              aria-checked={draft.tripStartNotifications}
              aria-label="여행 시작 알림"
              onClick={() =>
                setBooleanSetting(
                  "tripStartNotifications",
                  !draft.tripStartNotifications,
                )
              }
            />
          </S.SettingRow>

          <S.PermissionPanel>
            <S.PermissionInfo>
              <CircleAlert size={25} aria-hidden="true" />
              <S.PermissionText>
                푸쉬 알림 권한:
                <S.PermissionStatus
                  $allowed={pushConnected}
                  style={{ color: pushConnected ? "#00544A" : "#D94343" }}
                >
                  {checkingPush
                    ? "확인 중"
                    : pushConnected
                      ? "연결됨"
                      : "해제됨"}
                </S.PermissionStatus>
              </S.PermissionText>
            </S.PermissionInfo>
            <S.PermissionButton
              type="button"
              onClick={requestBrowserNotifications}
              disabled={
                requestingPermission ||
                checkingPush ||
                notificationPermission === "unsupported" ||
                notificationPermission === "insecure"
              }
            >
              {checkingPush
                ? "확인 중"
                : requestingPermission
                  ? "처리 중"
                  : pushConnected
                    ? "알림 해제하기"
                    : notificationPermission === "granted"
                      ? "알림 연결하기"
                      : "알림 허용하기"}
            </S.PermissionButton>
          </S.PermissionPanel>
          {permissionMessage && (
            <S.Feedback role="status">{permissionMessage}</S.Feedback>
          )}
        </S.SettingsCard>

        <S.SettingsCard>
          <S.SettingsCardTitle>서비스 설정</S.SettingsCardTitle>
          <S.SettingRow>
            <S.RowIcon aria-hidden="true">
              <MapPin />
            </S.RowIcon>
            <S.SettingText>
              <S.SettingName>위치서비스</S.SettingName>
              <S.SettingDescription>
                현재 위치를 이용한 장소 추천을 허용할까요?
              </S.SettingDescription>
            </S.SettingText>
            <S.ServiceToggleButton
              type="button"
              role="switch"
              aria-label="위치서비스"
              aria-checked={draft.locationServiceAllowed}
              $checked={draft.locationServiceAllowed}
              disabled={locating}
              onClick={
                draft.locationServiceAllowed
                  ? handleLocationDisallow
                  : () => void handleLocationAllow()
              }
            />
            <S.ServiceChoiceGroup role="group" aria-label="위치서비스">
              <S.ChoiceButton
                type="button"
                $selected={draft.locationServiceAllowed}
                aria-pressed={draft.locationServiceAllowed}
                disabled={locating}
                onClick={() => void handleLocationAllow()}
              >
                허용
              </S.ChoiceButton>
              <S.ChoiceButton
                type="button"
                $selected={!draft.locationServiceAllowed}
                aria-pressed={!draft.locationServiceAllowed}
                disabled={locating}
                onClick={handleLocationDisallow}
              >
                허용 안 함
              </S.ChoiceButton>
            </S.ServiceChoiceGroup>
          </S.SettingRow>
          {locating && (
            <S.Feedback role="status">현재 위치 확인 중...</S.Feedback>
          )}
          {locationMessage && (
            <S.Feedback role="status">{locationMessage}</S.Feedback>
          )}

          <S.SettingDivider />

          <S.SettingRow>
            <S.RowIcon aria-hidden="true">
              <Megaphone />
            </S.RowIcon>
            <S.SettingText>
              <S.SettingName>마케팅 수신</S.SettingName>
              <S.SettingDescription>
                이벤트와 혜택 소식 수신에 동의할까요?
              </S.SettingDescription>
            </S.SettingText>
            <S.ServiceToggleButton
              type="button"
              role="switch"
              aria-label="마케팅 수신"
              aria-checked={draft.marketingAllowed}
              $checked={draft.marketingAllowed}
              onClick={() =>
                setBooleanSetting("marketingAllowed", !draft.marketingAllowed)
              }
            />
            <S.ServiceChoiceGroup role="group" aria-label="마케팅 수신">
              <S.ChoiceButton
                type="button"
                $selected={draft.marketingAllowed}
                aria-pressed={draft.marketingAllowed}
                onClick={() => setBooleanSetting("marketingAllowed", true)}
              >
                허용
              </S.ChoiceButton>
              <S.ChoiceButton
                type="button"
                $selected={!draft.marketingAllowed}
                aria-pressed={!draft.marketingAllowed}
                onClick={() => setBooleanSetting("marketingAllowed", false)}
              >
                허용 안 함
              </S.ChoiceButton>
            </S.ServiceChoiceGroup>
          </S.SettingRow>
        </S.SettingsCard>

        <S.SettingsCard>
          <S.SettingsCardTitle>임시데이터</S.SettingsCardTitle>
          <S.TempDataRow>
            <S.RowIcon aria-hidden="true">
              <Database />
            </S.RowIcon>
            <S.SettingText>
              <S.SettingName>
                브라우저에 저장된 임시데이터를 삭제해요.
              </S.SettingName>
              <S.SettingDescription>
                계정과 여행 기록은 유지됩니다.
              </S.SettingDescription>
            </S.SettingText>
            <S.ClearDataButton
              type="button"
              onClick={() => {
                setIsClearDialogOpen(true);
              }}
            >
              임시데이터 삭제
            </S.ClearDataButton>
          </S.TempDataRow>
        </S.SettingsCard>

        {createPortal(
          <S.FloatingActionBar $visible={hasChanges} aria-hidden={!hasChanges}>
            <S.FloatingActionPanel
              $visible={hasChanges}
              role="region"
              aria-label="변경사항 저장"
            >
              <S.FloatingActionText>변경사항이 있어요.</S.FloatingActionText>

              <S.FloatingActionButtons>
                <S.FloatingResetButton
                  type="button"
                  disabled={!hasChanges || saving}
                  onClick={() => setDraft({ ...savedSettings })}
                >
                  초기화
                </S.FloatingResetButton>

                <S.FloatingSaveButton
                  type="button"
                  disabled={!hasChanges || saving}
                  onClick={() => onSave({ ...draft })}
                >
                  설정 저장
                </S.FloatingSaveButton>
              </S.FloatingActionButtons>
            </S.FloatingActionPanel>
          </S.FloatingActionBar>,
          document.body,
        )}

        {isClearDialogOpen && (
          <S.DialogBackdrop>
            <S.DialogBox
              role="dialog"
              aria-modal="true"
              aria-labelledby="clear-data-title"
              aria-describedby="clear-data-description"
            >
              <S.DialogTitle id="clear-data-title">
                임시데이터를 삭제할까요?
              </S.DialogTitle>
              <S.DialogDescription id="clear-data-description">
                라우티의 임시 저장 데이터만 삭제하며, 계정과 여행 기록은
                삭제하지 않아요.
              </S.DialogDescription>
              <S.DialogActions>
                <S.DialogCancelButton
                  type="button"
                  disabled={clearing}
                  onClick={() => setIsClearDialogOpen(false)}
                >
                  취소
                </S.DialogCancelButton>
                <S.DialogConfirmButton
                  type="button"
                  disabled={clearing}
                  onClick={() => void clearTemporaryData()}
                >
                  삭제
                </S.DialogConfirmButton>
              </S.DialogActions>
            </S.DialogBox>
          </S.DialogBackdrop>
        )}
      </S.SettingsContent>
    </>
  );
}
