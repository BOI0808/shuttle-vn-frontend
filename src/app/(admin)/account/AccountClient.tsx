"use client";

import { useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { BackLink } from "@/components/ui/BackLink";
import { AvatarActions } from "@/components/profile/AvatarActions";
import { ProfileInfoForm } from "@/components/profile/ProfileInfoForm";
import { ChangePasswordForm } from "@/components/profile/ChangePasswordForm";
import { USER_ROLE_LABEL } from "@/config/app";
import { useAuthStore } from "@/stores/auth.store";
import { cn } from "@/utils";

type AccountTab = "info" | "password";

export default function AccountClient() {
  const user = useAuthStore((state) => state.user);
  const [activeTab, setActiveTab] = useState<AccountTab>("info");

  const fullName = user?.fullName?.trim() || "Tài khoản quản trị";
  const roleLabel = user ? USER_ROLE_LABEL[user.role] : "Quản trị viên";
  const workspaceHref = user?.role === "Admin" ? "/dashboard" : "/schedule";
  const workspaceLabel = user?.role === "Admin" ? "Về bảng điều khiển" : "Về lịch sân";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-[24px] font-semibold leading-[32px] text-ink">
            Hồ sơ cá nhân
          </h1>
          <p className="mt-1 font-sans text-[14px] leading-[20px] text-ink-secondary">
            Quản lý thông tin tài khoản và bảo mật đăng nhập trong không gian quản trị
          </p>
        </div>

        <BackLink href={workspaceHref}>{workspaceLabel}</BackLink>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[300px_1fr]">
        {/* Admin / Staff identity summary */}
        <aside className="rounded-[12px] border border-line bg-white p-5 shadow-xs">
          <div className="flex flex-col items-center border-b border-line pb-5 text-center">
            <Avatar
              name={fullName}
              avatarUrl={user?.avatarUrl}
              size={80}
              className="size-20 bg-brand-soft font-display text-[26px] font-semibold text-brand-strong"
            />
            <p className="mt-3.5 font-display text-[17px] font-semibold text-ink">
              {fullName}
            </p>
            <p className="mt-0.5 text-[13px] text-ink-secondary break-all">
              {user?.email ?? "—"}
            </p>
            <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 font-sans text-[12px] font-semibold text-brand-strong">
              <span className="size-1.5 rounded-full bg-brand-strong" aria-hidden="true" />
              {roleLabel}
            </span>
            <AvatarActions className="mt-4 justify-center" />
          </div>

          <dl className="mt-4 space-y-3 text-[13px]">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-ink-secondary">Số điện thoại</dt>
              <dd className="font-medium text-ink tabular-nums">
                {user?.phone || "Chưa cập nhật"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-ink-secondary">Vai trò</dt>
              <dd className="font-medium text-ink">{roleLabel}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-ink-secondary">Trạng thái</dt>
              <dd className="font-medium text-brand-strong">Đang hoạt động</dd>
            </div>
          </dl>
        </aside>

        {/* Tabs & Forms */}
        <div>
          <div
            role="tablist"
            aria-label="Mục hồ sơ cá nhân"
            className="mb-5 inline-flex gap-1 rounded-[10px] border border-line bg-surface-soft p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "info"}
              data-admin-motion="tab"
              onClick={() => setActiveTab("info")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-[7px] px-4 py-2 font-sans text-[13px] font-semibold transition-all duration-150",
                activeTab === "info"
                  ? "bg-white text-ink shadow-xs"
                  : "text-ink-secondary hover:text-ink"
              )}
            >
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                person
              </span>
              Thông tin cá nhân
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "password"}
              data-admin-motion="tab"
              onClick={() => setActiveTab("password")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-[7px] px-4 py-2 font-sans text-[13px] font-semibold transition-all duration-150",
                activeTab === "password"
                  ? "bg-white text-ink shadow-xs"
                  : "text-ink-secondary hover:text-ink"
              )}
            >
              <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                lock
              </span>
              Bảo mật
            </button>
          </div>

          {activeTab === "info" && <ProfileInfoForm />}
          {activeTab === "password" && <ChangePasswordForm />}
        </div>
      </div>
    </div>
  );
}

