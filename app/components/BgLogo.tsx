"use client";
/**
 * BgLogo – fixed animated background watermark.
 * GPU-only animation (transform + opacity).
 * Renders once; stays behind ALL content via z-index:0.
 */
import Image from "next/image";

export default function BgLogo() {
  return (
    <>
      {/* Outer halo ring */}
      <div className="bg-logo-halo" aria-hidden="true" />

      {/* Logo watermark */}
      <div className="bg-logo-fixed" aria-hidden="true">
        <Image
          src="/logo.png"
          alt=""
          width={680}
          height={680}
          priority={false}
          loading="lazy"
          style={{ width: "100%", height: "auto", opacity: 1 }}
        />
      </div>
    </>
  );
}
