"use client";

import React, { useState } from "react";
import Image from "next/image";

interface MarkdownImageProps {
  src: string;
  alt?: string;
}

function MarkdownImage({ src, alt }: MarkdownImageProps) {
  const [aspectRatio, setAspectRatio] = useState(1);

  return (
    <div className="my-10 text-center">
      <div
        className="relative mx-auto rounded-md overflow-hidden max-h-[200px] sm:max-h-[400px]"
        style={{
          maxWidth: "100%",
          aspectRatio: aspectRatio,
        }}
      >
        <Image
          className="object-contain rounded-md"
          src={src}
          alt={alt ?? "Image"}
          fill
          sizes="(max-width: 800px) 100vw, 760px"
          onLoad={(e) => {
            const target = e.target as HTMLImageElement;
            setAspectRatio(target.naturalWidth / target.naturalHeight);
          }}
        />
      </div>
      {alt && (
        <div className="mt-2 font-mono text-xs text-muted text-center mb-4">
          {alt}
        </div>
      )}
    </div>
  );
}

export default MarkdownImage;
