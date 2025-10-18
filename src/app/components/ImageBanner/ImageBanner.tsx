"use client";
import React from "react";
import Image, { StaticImageData } from "next/image";

interface ImageBannerProps {
  image: StaticImageData;
  title: string;
  ctaText: string;
  width?: number;
  height?: number;
  onClick?: () => void;
  marginBottom?: number;
  fontSize?: number;
  color?: string;
  fontFamily?: string;
}

const ImageBanner: React.FC<ImageBannerProps> = ({
  image,
  title,
  ctaText,
  width,
  height,
  onClick,
  marginBottom,
  fontSize,
  color,
  fontFamily,
}) => {
  return (
    <div
      className="relative rounded-lg overflow-hidden"
      style={{ width, height }}
    >
      <Image
        src={image}
        alt={title}
        className="object-cover"
        width={width}
        priority
      />
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <h2
          className="text-white text-3xl font-bold"
          style={{
            marginBottom: marginBottom,
            fontSize: fontSize,
            fontFamily: fontFamily,
            color: color,
          }}
        >
          {title}
        </h2>
        <div className="flex justify-end">
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-300 hover:text-black transition cursor-pointer"
            onClick={onClick}
          >
            {ctaText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageBanner;
