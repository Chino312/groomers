// app/page.tsx
"use client";
import React from "react";
import { useSearch } from "./context/SearchContext";
import { useFilter } from "./context/FilterContext";
import Card from "./components/Card/Card";
import Filter from "./components/Filter/Filter";
import ImageBanner from "./components/ImageBanner/ImageBanner";
import pet3 from "../../public/pet3.jpg";
import pet4 from "../../public/pet4.jpeg";
import { homepage } from "./constants/variables";

const heroBanners = [
  {
    id: 1,
    image: pet3,
    title: homepage.banners.title.banner1,
    ctaText: homepage.banners.ctaText1,
    width: 1000,
    height: 400,
    marginBottom: 230,
    color: "lightBlue",
    fontSize: 50,
    fontFamily: "Arial",
  },
  {
    id: 2,
    image: pet4,
    title: homepage.banners.title.banner2,
    ctaText: homepage.banners.ctaText2,
    width: 1200,
    height: 500,
    marginBottom: 160,
    color: "white",
    fontSize: 78,
    fontFamily: "Comic Sans",
  },
];

export default function HomePage() {
  const { results, query } = useSearch();
  const { selectedFilters } = useFilter();

  const hasSearch =
    query.trim() !== "" ||
    Object.values(selectedFilters).some((arr) => arr.length > 0);

  const filteredResults = hasSearch
    ? results.filter((groomer) =>
        Object.entries(selectedFilters).every(([category, values]) => {
          if (values.length === 0) return true;
          if (category.toLowerCase() === "location")
            return values.some(
              (val) => val.toLowerCase() === groomer.location.toLowerCase()
            );
          if (category.toLowerCase() === "services")
            return groomer.services.some((s) =>
              values.some((val) => s.toLowerCase() === val.toLowerCase())
            );
          if (category.toLowerCase() === "rating") {
            const ratings = values.map((v) => parseInt(v));
            return ratings.includes(Math.floor(groomer.rating));
          }
          return true;
        })
      )
    : [];

  return (
    <main className="p-4">
      {!hasSearch ? (
        // Hero banners
        <div className="flex flex-col items-center space-y-8">
          {heroBanners.map((banner) => (
            <ImageBanner
              key={banner.id}
              image={banner.image}
              title={banner.title}
              ctaText={banner.ctaText}
              width={banner.width}
              height={banner.height}
              marginBottom={banner.marginBottom}
              color={banner.color}
              fontSize={banner.fontSize}
              fontFamily={banner.fontFamily}
              onClick={() => console.log(`Clicked banner ${banner.id}`)}
            />
          ))}
        </div>
      ) : (
        <>
          {/* Search results */}
          <div className="flex items-center justify-between mb-6 space-x-4">
            <h1 className="text-2xl font-bold">Results for... "{query}"</h1>
            <Filter />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredResults.length > 0 ? (
              filteredResults.map((groomer) => (
                <Card
                  key={groomer.id}
                  title={groomer.name}
                  location={groomer.location}
                  rating={groomer.rating}
                />
              ))
            ) : (
              <p className="col-span-full text-gray-500 text-center">
                No groomers found.
              </p>
            )}
          </div>
        </>
      )}
    </main>
  );
}
