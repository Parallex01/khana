import Hero from "./Hero";

import FoodCategories from "./FoodCategories";

import BuildMealPreview from "./BuildMealPreview";

import SignatureDishes from "./SignatureDishes";

import PackagingExperience from "./PackagingExperience";

export default function HomePage() {
  return (
    <main className="khana-home">

      <Hero />

      <FoodCategories />

      <BuildMealPreview />

      <SignatureDishes />

      <PackagingExperience />

    </main>
  );
}