"use client";

import { FiX } from "react-icons/fi";
import { ServiceApiItem } from "@/models/service";
import { Dictionary } from "@/features/i18n/i18nConfig";

interface TripSelectedServicesListProps {
  services: ServiceApiItem[];
  onRemoveService: (serviceId: number) => void;
  dict: Dictionary["tripDetails"];
}

export default function TripSelectedServicesList({
  services,
  onRemoveService,
  dict,
}: TripSelectedServicesListProps) {
  if (services.length === 0) return null;

  return (
    <div className="space-y-2 pt-2 border-t border-gray-100">
      <div className="text-xs font-bold text-[#102c4c]">
        {dict.selectedServices} ({services.length})
      </div>
      <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
        {services.map((service) => (
          <div
            key={service.id}
            className="flex items-center justify-between text-xs py-1.5 px-2.5 rounded-xl bg-[#e1f6fa]/10 text-slate-800"
          >
            <span className="truncate pr-2 font-medium">{service.name}</span>
            <div className="flex items-center gap-2 shrink-0">
              <span className="font-bold text-[#102c4c]">
                +{service.adultPrice}&nbsp;&euro;
              </span>
              <button
                type="button"
                onClick={() => onRemoveService(service.id)}
                className="text-slate-400 hover:text-red-500 transition-colors"
                title={dict.remove}
                aria-label={`${dict.remove} ${service.name}`}
              >
                <FiX className="text-xs" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
