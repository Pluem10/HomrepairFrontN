import React from "react";
import { Link } from "react-router-dom";

export default function ServiceCard({ service }) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-emerald-900 bg-slate-900 shadow-sm
                    hover:border-emerald-600 hover:shadow-emerald-900/30 transition">

      {/* Image */}
      <div className="relative aspect-[16/9] bg-slate-950 flex items-center justify-center">
        <img
          src={service.coverUrl}
          alt={service.name}
          className="max-h-full max-w-full object-contain p-2 transition"
          onError={(e) => {
            e.currentTarget.src =
              "https://picsum.photos/seed/home-repair/800/450";
          }}
        />

        {/* price badge */}
        <div className="absolute left-4 bottom-4 rounded-full
                        bg-emerald-950/90 border border-emerald-800
                        px-3 py-1 text-sm font-semibold text-emerald-200">
          ฿{service.price}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <h3 className="text-lg font-bold text-white line-clamp-1">
          {service.name}
        </h3>

        <p className="text-sm text-emerald-200/80 line-clamp-2">
          {service.description}
        </p>

        <div className="pt-2 flex items-center justify-between">
          <span className="text-xs text-emerald-300">
            เลือกวัน-เวลานัดหมาย
          </span>

          <Link
            to={`/booking/${service._id}`}
            className="rounded-2xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white
                       hover:bg-emerald-700 active:scale-[0.98] transition"
          >
            จองบริการ
          </Link>
        </div>
      </div>
    </div>
  );
}
