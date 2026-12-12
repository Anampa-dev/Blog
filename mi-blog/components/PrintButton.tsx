"use client";

export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="px-btn primary">
      Imprimir / guardar PDF
    </button>
  );
}
