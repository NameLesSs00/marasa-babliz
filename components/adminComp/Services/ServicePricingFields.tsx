"use client";

interface ServicePricingFieldsProps {
  adultPrice: number;
  childPrice: number;
  infPrice: number;
  onAdultPriceChange: (val: number) => void;
  onChildPriceChange: (val: number) => void;
  onInfPriceChange: (val: number) => void;
}

export default function ServicePricingFields({
  adultPrice,
  childPrice,
  infPrice,
  onAdultPriceChange,
  onChildPriceChange,
  onInfPriceChange,
}: ServicePricingFieldsProps) {
  return (
    <div className="p-4 rounded-2xl border border-[#102c4c]/10 bg-[#f7fcfd]/50 space-y-3">
      <label className="block text-xs font-bold uppercase tracking-wider text-[#102c4c]">
        Service Pricing (EUR)
      </label>
      <p className="text-[11px] text-gray-500">
        Adult service price must be greater than €0. Child and infant prices may be zero.
      </p>
      <div className="grid grid-cols-3 gap-3">
        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold text-gray-600 uppercase">
            Adult (€) *
          </label>
          <input
            type="number"
            min="0.01"
            step="0.01"
            required
            value={adultPrice}
            onChange={(e) => onAdultPriceChange(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#102c4c] font-bold focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold text-gray-600 uppercase">
            Child (€)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={childPrice}
            onChange={(e) => onChildPriceChange(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#102c4c] font-medium focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-[11px] font-bold text-gray-600 uppercase">
            Infant (€)
          </label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={infPrice}
            onChange={(e) => onInfPriceChange(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-[#102c4c] font-medium focus:outline-none focus:ring-2 focus:ring-[#102c4c]/20 focus:border-[#102c4c]"
          />
        </div>
      </div>
    </div>
  );
}
