"use client";

import { useState, type KeyboardEvent } from "react";
import { RoleGuard } from "@/components/auth/RoleGuard";
import { ChangePasswordForm } from "@/components/profile/ChangePasswordForm";
import { ProfileInfoForm } from "@/components/profile/ProfileInfoForm";
import { ProfileBookingStats, ProfileSidebar } from "@/components/profile/ProfileSidebar";
import { useAuthStore } from "@/stores/auth.store";
import styles from "@/components/profile/profile.module.css";

const TABS = [
  { id: "info", label: "Thông tin cá nhân" },
  { id: "password", label: "Bảo mật" },
] as const;

type Tab = (typeof TABS)[number]["id"];

function ProfileSettings() {
  const [activeTab, setActiveTab] = useState<Tab>("info");

  function handleTabKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number;

    switch (event.key) {
      case "ArrowLeft":
        nextIndex = (index + TABS.length - 1) % TABS.length;
        break;
      case "ArrowRight":
        nextIndex = (index + 1) % TABS.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = TABS.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    const nextTab = TABS[nextIndex].id;
    setActiveTab(nextTab);
    document.getElementById(`profile-tab-${nextTab}`)?.focus();
  }

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <h1>Hồ sơ cá nhân</h1>
        <p>Quản lý thông tin liên hệ và bảo mật tài khoản.</p>
      </header>

      <div className={styles.grid}>
        <ProfileSidebar />
        <div className={styles.settings}>
          <div role="tablist" aria-label="Cài đặt tài khoản" className={styles.tabs}>
            {TABS.map(({ id, label }, index) => (
              <button
                key={id}
                id={`profile-tab-${id}`}
                type="button"
                role="tab"
                data-ui-motion="tab"
                aria-selected={activeTab === id}
                aria-controls={`profile-panel-${id}`}
                tabIndex={activeTab === id ? 0 : -1}
                onClick={() => setActiveTab(id)}
                onKeyDown={(event) => handleTabKeys(event, index)}
              >
                {label}
              </button>
            ))}
          </div>

          {TABS.map(({ id }) => (
            <section
              key={id}
              id={`profile-panel-${id}`}
              role="tabpanel"
              aria-labelledby={`profile-tab-${id}`}
              hidden={activeTab !== id}
              className={styles.panel}
            >
              {activeTab === id && (id === "info" ? <ProfileInfoForm /> : <ChangePasswordForm />)}
            </section>
          ))}
        </div>
        <ProfileBookingStats />
      </div>
    </div>
  );
}

export default function ProfileClient() {
  const accountId = useAuthStore((state) => state.user?.accountId);

  return (
    <RoleGuard allowedRoles={["Customer"]}>
      <ProfileSettings key={accountId} />
    </RoleGuard>
  );
}
