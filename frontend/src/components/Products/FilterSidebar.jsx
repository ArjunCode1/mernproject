import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const FilterSidebar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    category: "",
    gender: "",
    color: "",
    size: [],
    material: [],
    brand: [],
    minPrice: 0,
    maxPrice: 100,
  });

  const [priceRange, setPriceRange] = useState([0, 100]);

  const categories = ["Top Wear", "Bottom Wear"];
  const colors = [
    "Red",
    "Blue",
    "Black",
    "Yellow",
    "Gray",
    "White",
    "Pink",
    "Beige",
    "Navy",
  ];
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  const materials = [
    "Cotton",
    "Wool",
    "Denim",
    "Polyster",
    "Silk",
    "Linen",
    "Viscose",
    "Fleece",
  ];
  const brands = [
    "Urban Threads",
    "Modern Fit",
    "Street Style",
    "Beach Breeze",
    "Fashionista",
    "ChicStyle",
  ];
  const genders = ["Men", "Women"];

  /* ---------- Sync FROM URL ---------- */
  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    const maxPrice = params.maxPrice ? Number(params.maxPrice) : 100;

    setFilters({
      category: params.category || "",
      gender: params.gender || "",
      color: params.color || "",
      size: params.size ? params.size.split(",") : [],
      material: params.material ? params.material.split(",") : [],
      brand: params.brand ? params.brand.split(",") : [],
      minPrice: 0,
      maxPrice,
    });

    setPriceRange([0, maxPrice]);
  }, [searchParams]);

  /* ---------- Update URL ---------- */
  const updateURLParams = (newFilters) => {
    const params = new URLSearchParams();

    Object.keys(newFilters).forEach((key) => {
      const value = newFilters[key];

      if (Array.isArray(value) && value.length > 0) {
        params.set(key, value.join(","));
      } else if (value && !(key === "maxPrice" && value === 100)) {
        params.set(key, value);
      }
    });

    setSearchParams(params);
    navigate(`?${params.toString()}`);
  };

  /* ---------- Handle Filters ---------- */
  const handleFilterChange = (e) => {
    const { name, value, checked, type } = e.target;
    let newFilters = { ...filters };

    if (type === "checkbox") {
      newFilters[name] = checked
        ? [...newFilters[name], value]
        : newFilters[name].filter((item) => item !== value);
    } else {
      newFilters[name] = value;
    }

    setFilters(newFilters);
    updateURLParams(newFilters);
  };

  /* ---------- Handle Price ---------- */
  const handlePriceChange = (e) => {
    const newPrice = Number(e.target.value);

    setPriceRange([0, newPrice]);

    const newFilters = {
      ...filters,
      minPrice: 0,
      maxPrice: newPrice,
    };

    setFilters(newFilters);
    updateURLParams(newFilters);
  };

  return (
    <div className="p-4">
      {/* Category */}
      <div className="mb-6">
        <label className="block mb-2 font-medium">Category</label>
        {categories.map((category) => (
          <label key={category} className="flex items-center mb-1">
            <input
              type="radio"
              name="category"
              value={category}
              checked={filters.category === category}
              onChange={handleFilterChange}
              className="mr-2"
            />
            {category}
          </label>
        ))}
      </div>

      {/* Gender */}
      <div className="mb-6">
        <label className="block mb-2 font-medium">Gender</label>
        {genders.map((gender) => (
          <label key={gender} className="flex items-center mb-1">
            <input
              type="radio"
              name="gender"
              value={gender}
              checked={filters.gender === gender}
              onChange={handleFilterChange}
              className="mr-2"
            />
            {gender}
          </label>
        ))}
      </div>

      {/* Color */}
      <div className="mb-6">
        <label className="block mb-2 font-medium">Color</label>
        <div className="flex gap-2 flex-wrap">
          {colors.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() =>
                handleFilterChange({
                  target: { name: "color", value: color, type: "button" },
                })
              }
              className={`w-8 h-8 rounded-full border ${
                filters.color === color ? "ring-2 ring-blue-500" : ""
              }`}
              style={{ backgroundColor: color.toLowerCase() }}
            />
          ))}
        </div>
      </div>

      {/* Size */}
      <div className="mb-6">
        <label className="block mb-2 font-medium">Size</label>
        {sizes.map((size) => (
          <label key={size} className="flex items-center mb-1">
            <input
              type="checkbox"
              name="size"
              value={size}
              checked={filters.size.includes(size)}
              onChange={handleFilterChange}
              className="mr-2"
            />
            {size}
          </label>
        ))}
      </div>

      {/* Material */}
      <div className="mb-6">
        <label className="block mb-2 font-medium">Material</label>
        {materials.map((material) => (
          <label key={material} className="flex items-center mb-1">
            <input
              type="checkbox"
              name="material"
              value={material}
              checked={filters.material.includes(material)}
              onChange={handleFilterChange}
              className="mr-2"
            />
            {material}
          </label>
        ))}
      </div>

      {/* Brand */}
      <div className="mb-6">
        <label className="block mb-2 font-medium">Brand</label>
        {brands.map((brand) => (
          <label key={brand} className="flex items-center mb-1">
            <input
              type="checkbox"
              name="brand"
              value={brand}
              checked={filters.brand.includes(brand)}
              onChange={handleFilterChange}
              className="mr-2"
            />
            {brand}
          </label>
        ))}
      </div>

      {/* Price */}
      <div className="mb-8">
        <label className="block mb-2 font-medium">Price Range</label>
        <input
          type="range"
          min={0}
          max={100}
          value={priceRange[1]}
          onChange={handlePriceChange}
          className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-gray-600 mt-2">
        <span>$0</span>
        <span>${priceRange[1]}</span>
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
