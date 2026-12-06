"use client";

import { FiEdit2, FiGlobe, FiTrash2 } from "react-icons/fi";
import { CountryTransferItem } from "@/models/countryTransfer";

interface CountryTransfersTableProps {
  items: CountryTransferItem[];
  isLoading: boolean;
  onEdit: (item: CountryTransferItem) => void;
  onDelete: (item: CountryTransferItem) => void;
}

export default function CountryTransfersTable({
  items,
  isLoading,
  onEdit,
  onDelete,
}: CountryTransfersTableProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-[24px] p-8 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] border border-[#102c4c]/10">
        <div className="animate-pulse space-y-4">
          <div className="h-10 bg-gray-100 rounded-xl w-full" />
          <div className="h-14 bg-gray-50 rounded-xl w-full" />
          <div className="h-14 bg-gray-50 rounded-xl w-full" />
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-[24px] p-12 shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] border border-[#102c4c]/10 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#102c4c]/5 text-[#102c4c] flex items-center justify-center mx-auto mb-3">
          <FiGlobe className="w-6 h-6 text-[#102c4c]" />
        </div>
        <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#102c4c]">
          No Country Transfers Found
        </h3>
        <p className="font-[family-name:var(--font-lato)] text-xs sm:text-sm text-[#4c6577] max-w-sm mx-auto mt-1">
          No transfer countries registered yet. Click &quot;Add Country Transfer&quot; to configure transfer countries.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[24px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.04)] border border-[#102c4c]/10 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#102c4c]/10 bg-[#f7fcfd]/60 text-[11px] font-bold uppercase tracking-wider text-[#102c4c]/60 font-[family-name:var(--font-lato)]">
              <th className="py-4 px-5 sm:px-6 w-20">ID</th>
              <th className="py-4 px-5 sm:px-6">Country / Region</th>
              <th className="py-4 px-5 sm:px-6">Dial Code</th>
              <th className="py-4 px-5 sm:px-6">Created Date</th>
              <th className="py-4 px-5 sm:px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#102c4c]/6 text-xs sm:text-sm font-[family-name:var(--font-lato)]">
            {items.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-[#f7fcfd]/40 transition-colors"
              >
                <td className="py-4 px-5 sm:px-6">
                  <span className="font-mono text-xs font-extrabold text-[#102c4c] bg-[#f7fcfd] px-2.5 py-1 rounded-md border border-[#102c4c]/10">
                    #{item.id}
                  </span>
                </td>

                <td className="py-4 px-5 sm:px-6">
                  <span className="font-bold text-[#102c4c] text-sm">
                    {item.name}
                  </span>
                </td>

                <td className="py-4 px-5 sm:px-6">
                  <span className="inline-flex items-center font-mono font-bold text-xs px-2.5 py-0.5 rounded-full bg-[#102c4c]/5 text-[#102c4c] border border-[#102c4c]/10">
                    {item.code ? (item.code.startsWith("+") ? item.code : `+${item.code}`) : "-"}
                  </span>
                </td>

                <td className="py-4 px-5 sm:px-6 text-gray-500 text-xs">
                  {item.createdAt
                    ? new Date(item.createdAt).toLocaleDateString()
                    : "—"}
                </td>

                <td className="py-4 px-5 sm:px-6 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => onEdit(item)}
                      title="Edit country transfer"
                      className="p-2 rounded-xl text-[#102c4c] hover:bg-[#f7fcfd] hover:text-[#087ea5] transition cursor-pointer"
                    >
                      <FiEdit2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(item)}
                      title="Delete country transfer"
                      className="p-2 rounded-xl text-red-500 hover:bg-red-50 transition cursor-pointer"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
