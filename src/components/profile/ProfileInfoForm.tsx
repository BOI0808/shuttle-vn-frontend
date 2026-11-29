"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { useAuthStore } from "@/stores/auth.store";
import { authService } from "@/services";
import { getErrorMessage } from "@/utils";

const schema = z.object({
  fullName: z.string().min(2, "Họ tên không được để trống"),
  phone: z.string().regex(/^0\d{9}$/, "Số điện thoại không hợp lệ"),
});

type FormData = z.infer<typeof schema>;

export function ProfileInfoForm() {
  const { user, setUser } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);

  const defaultValues: FormData = {
    fullName: user?.fullName ?? "",
    phone: user?.phone ?? "",
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema), defaultValues });

  const updateMutation = useMutation({
    mutationFn: (data: FormData) => authService.updateProfile(data),
    onSuccess: (authUser) => {
      setUser(authUser);
      setIsEditing(false);
      toast.success("Thông tin đã được cập nhật");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  function handleEdit() {
    reset(defaultValues);
    setIsEditing(true);
  }

  function handleCancel() {
    reset(defaultValues);
    setIsEditing(false);
  }

  const onSubmit = (data: FormData) => updateMutation.mutate(data);

  return (
    <div className="rounded-[12px] border border-line bg-white p-6 shadow-xs">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-[18px] font-medium leading-[26px] text-ink">
            Thông tin cá nhân
          </h2>
          <p className="mt-0.5 font-sans text-[12px] leading-[16px] text-ink-secondary">
            Cập nhật họ tên và số điện thoại
          </p>
        </div>
        {!isEditing && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            icon="edit"
            onClick={handleEdit}
          >
            Chỉnh sửa
          </Button>
        )}
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        <div>
          <Label htmlFor="fullName">Họ và tên</Label>
          <Input
            id="fullName"
            type="text"
            disabled={!isEditing}
            icon={
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                person
              </span>
            }
            error={errors.fullName?.message}
            {...register("fullName")}
          />
        </div>

        <div>
          <Label htmlFor="email" className="flex items-center gap-2">
            <span>Email</span>
            <span className="rounded bg-status-info-bg px-1.5 py-0.5 font-sans text-[11px] font-medium text-status-info">
              Dùng để đăng nhập
            </span>
          </Label>
          <Input
            id="email"
            type="email"
            disabled
            readOnly
            value={user?.email ?? ""}
            icon={
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                mail
              </span>
            }
          />
        </div>

        <div>
          <Label htmlFor="phone">Số điện thoại</Label>
          <Input
            id="phone"
            type="tel"
            disabled={!isEditing}
            icon={
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                phone
              </span>
            }
            error={errors.phone?.message}
            {...register("phone")}
          />
        </div>

        {isEditing && (
          <div className="flex items-center gap-2.5 pt-2">
            <Button
              type="submit"
              variant="primary"
              icon="save"
              loading={updateMutation.isPending}
            >
              {updateMutation.isPending ? "Đang lưu..." : "Lưu thay đổi"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
            >
              Hủy
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}
