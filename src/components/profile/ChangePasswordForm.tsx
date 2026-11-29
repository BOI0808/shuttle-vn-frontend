"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { authService } from "@/services";
import { getErrorMessage } from "@/utils";

const schema = z
  .object({
    oldPassword: z.string().min(1, "Mật khẩu hiện tại không đúng"),
    newPassword: z.string().min(8, "Mật khẩu mới phải có ít nhất 8 ký tự"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof schema>;

const STRENGTH_COLORS = ["#ef4444", "#f97316", "#eab308", "#22c55e"];
const STRENGTH_LABELS = ["Quá yếu", "Yếu", "Trung bình", "Mạnh"];

function calcStrength(pw: string) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

export function ChangePasswordForm() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const newPassword = watch("newPassword") ?? "";
  const strength = useMemo(() => calcStrength(newPassword), [newPassword]);

  const changePasswordMutation = useMutation({
    mutationFn: (data: FormData) =>
      authService.changePassword({
        currentPassword: data.oldPassword,
        newPassword: data.newPassword,
        confirmNewPassword: data.confirmPassword,
      }),
    onSuccess: () => {
      reset();
      toast.success("Mật khẩu đã được cập nhật");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const onSubmit = (data: FormData) => changePasswordMutation.mutate(data);

  return (
    <div className="rounded-[12px] border border-line bg-white p-6 shadow-xs">
      <div className="mb-5">
        <h2 className="font-display text-[18px] font-medium leading-[26px] text-ink">
          Đổi mật khẩu
        </h2>
        <p className="mt-0.5 font-sans text-[12px] leading-[16px] text-ink-secondary">
          Nên dùng mật khẩu mạnh, ít nhất 8 ký tự
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        <div>
          <Label htmlFor="oldPassword">Mật khẩu hiện tại</Label>
          <Input
            id="oldPassword"
            type="password"
            placeholder="Nhập mật khẩu hiện tại"
            icon={
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                lock
              </span>
            }
            error={errors.oldPassword?.message}
            {...register("oldPassword")}
          />
        </div>

        <div>
          <Label htmlFor="newPassword">Mật khẩu mới</Label>
          <Input
            id="newPassword"
            type="password"
            placeholder="Ít nhất 8 ký tự"
            icon={
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                lock_reset
              </span>
            }
            error={errors.newPassword?.message}
            {...register("newPassword")}
          />
          <div className="mt-2">
            <div className="mb-1 flex gap-1">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-1 flex-1 rounded-full transition-colors duration-200"
                  style={{
                    background:
                      i < strength ? STRENGTH_COLORS[strength - 1] : "#e5e7eb",
                  }}
                />
              ))}
            </div>
            <p
              className="font-sans text-[12px] font-medium"
              style={{
                color: newPassword ? STRENGTH_COLORS[strength - 1] : "#9ca3af",
              }}
            >
              {newPassword ? STRENGTH_LABELS[strength - 1] ?? "" : ""}
            </p>
          </div>
        </div>

        <div>
          <Label htmlFor="confirmPassword">Xác nhận mật khẩu mới</Label>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="Nhập lại mật khẩu mới"
            icon={
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                lock_reset
              </span>
            }
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />
        </div>

        <div className="pt-2">
          <Button
            type="submit"
            variant="primary"
            icon="lock_reset"
            loading={changePasswordMutation.isPending}
          >
            {changePasswordMutation.isPending
              ? "Đang cập nhật..."
              : "Cập nhật mật khẩu"}
          </Button>
        </div>
      </form>
    </div>
  );
}
