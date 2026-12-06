"use client";

import { useEffect, useState } from "react";
import { FiSave } from "react-icons/fi";
import { toast } from "sonner";
import { SettingItem } from "@/models/setting";
import {
  isValidWhatsAppNumber,
  useUpdateSettingMutation,
} from "@/features/settings/useSettings";
import AdminDrawer from "@/components/adminComp/Common/AdminDrawer";

interface SettingEditModalProps {
  setting: SettingItem | null;
  onClose: () => void;
}

export default function SettingEditModal({
  setting,
  onClose,
}: SettingEditModalProps) {
  const [value, setValue] = useState("");
  const updateMutation = useUpdateSettingMutation();
  const isOpen = Boolean(setting);

  useEffect(() => {
    const currentValue = setting?.value?.trim() ?? "";
    setValue(currentValue === "#" ? "" : setting?.value ?? "");
  }, [setting]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!setting) return;
    if (
      setting.key.toLowerCase().includes("whatsapp") &&
      !isValidWhatsAppNumber(value)
    ) {
      toast.error(
        "WhatsApp phone number is not set correctly. Use international format with the country code, such as +<country code><number>."
      );
      return;
    }

    try {
      await updateMutation.mutateAsync({
        id: setting.id,
        key: setting.key,
        value: value.trim(),
      });
      toast.success(`Updated "${setting.key}" successfully`);
      onClose();
    } catch (error: unknown) {
      const msg =
        (error as { response?: { data?: { message?: string } } })?.response
          ?.data?.message || "Failed to update setting";
      toast.error(msg);
    }
  };

  return (
    <AdminDrawer
      isOpen={isOpen}
      onClose={onClose}
      eyebrow="Links & Settings"
      title="Edit Setting"
      subtitle={setting?.key ?? ""}
      disableClose={updateMutation.isPending}
      widthClassName="max-w-md sm:max-w-lg"
      footer={
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={updateMutation.isPending}
            className="px-4 py-2.5 rounded-xl border border-gray-300 text-sm font-semibold text-[#102c4c]/80 hover:bg-gray-50 transition-colors cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="setting-edit-form"
            disabled={updateMutation.isPending}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#102c4c] hover:bg-[#0c5675] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
          >
            <FiSave className="w-4 h-4" />
            <span>{updateMutation.isPending ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      }
    >
      <form id="setting-edit-form" onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-[#102c4c]/70 mb-1.5">
            Setting Key (Read-Only)
          </label>
          <input
            type="text"
            value={setting?.key ?? ""}
            readOnly
            disabled
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-100 text-sm font-mono font-semibold text-[#102c4c]/80 cursor-not-allowed"
          />
        </div>

        <div>
          <label
            htmlFor="setting-value-input"
            className="block text-xs font-bold uppercase tracking-wider text-[#102c4c]/70 mb-1.5"
          >
            Value / URL
          </label>
          <input
            id="setting-value-input"
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="https://..."
            autoFocus
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm text-[#102c4c] focus:outline-none focus:border-[#102c4c] focus:ring-2 focus:ring-[#102c4c]/10"
          />
          <p className="text-xs text-[#102c4c]/50 mt-1.5">
            Leave empty to hide this link across the site.
          </p>
        </div>
      </form>
    </AdminDrawer>
  );
}
