"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import type { Category } from "@/lib/products";

const APPAREL_CHART = [
  { size: "XS", chest: "84–88", waist: "68–72" },
  { size: "S", chest: "89–94", waist: "73–78" },
  { size: "M", chest: "95–100", waist: "79–84" },
  { size: "L", chest: "101–106", waist: "85–90" },
  { size: "XL", chest: "107–113", waist: "91–97" },
  { size: "XXL", chest: "114–120", waist: "98–104" },
];

const WOMEN_CHART = [
  { size: "XS", waist: "60–64", hip: "86–90" },
  { size: "S", waist: "65–69", hip: "91–95" },
  { size: "M", waist: "70–74", hip: "96–100" },
  { size: "L", waist: "75–80", hip: "101–106" },
  { size: "XL", waist: "81–86", hip: "107–112" },
];

const SHOE_CHART = [
  { eu: "40", uk: "6.5", us: "7.5" },
  { eu: "41", uk: "7", us: "8" },
  { eu: "42", uk: "8", us: "9" },
  { eu: "43", uk: "9", us: "10" },
  { eu: "44", uk: "9.5", us: "10.5" },
  { eu: "45", uk: "10.5", us: "11.5" },
];

type ChartKind = "apparel" | "women" | "shoe" | null;

function chartFor(category: Category, slug: string): ChartKind {
  if (category === "Leggings" || category === "Sports Bras") return "women";
  if (category === "Accessories") return slug === "court-trainer" ? "shoe" : null;
  return "apparel";
}

export default function SizeGuide({ category, slug }: { category: Category; slug: string }) {
  const [open, setOpen] = useState(false);
  const kind = chartFor(category, slug);

  if (!kind) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-xs font-semibold uppercase tracking-wider text-ash underline underline-offset-2 hover:text-ink"
      >
        Size guide
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title="Size guide">
        {kind === "apparel" && (
          <SizeTable
            headers={["Size", "Chest (cm)", "Waist (cm)"]}
            rows={APPAREL_CHART.map((r) => [r.size, r.chest, r.waist])}
          />
        )}
        {kind === "women" && (
          <SizeTable
            headers={["Size", "Waist (cm)", "Hip (cm)"]}
            rows={WOMEN_CHART.map((r) => [r.size, r.waist, r.hip])}
          />
        )}
        {kind === "shoe" && (
          <SizeTable
            headers={["EU", "UK", "US"]}
            rows={SHOE_CHART.map((r) => [r.eu, r.uk, r.us])}
          />
        )}
        <p className="mt-4 text-xs text-ash">
          Measurements are approximate. For a looser fit, size up.
        </p>
      </Modal>
    </>
  );
}

function SizeTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b border-line text-xs uppercase tracking-wider text-ash">
          {headers.map((h) => (
            <th key={h} className="pb-2 font-semibold">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-b border-line last:border-0">
            {row.map((cell, j) => (
              <td key={j} className="py-2">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
