import type { CategorySummaryItem } from "../types";
import SectionHeader from "./SectionHeader";
import CategoryRow from "./CategoryRow";

interface CategorySummaryProps {
  categories: CategorySummaryItem[];
  onSeeAll?: () => void;
}

export default function CategorySummary({ categories, onSeeAll }: CategorySummaryProps) {
  return (
    <section className="px-5">
      <SectionHeader title="Resumen por categoría" actionLabel="Ver todo" onAction={onSeeAll} />
      <div className="flex flex-col gap-2">
        {categories.map((category) => (
          <CategoryRow key={category.id} {...category} />
        ))}
      </div>
    </section>
  );
}
