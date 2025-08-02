'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { ScrollArea } from '@/components/ui/scroll-area';

interface FilterSidebarProps {
  categories: string[];
  priceRange: [number, number];
  onPriceRangeChange: (value: [number, number]) => void;
  selectedCategories: string[];
  onSelectedCategoriesChange: (categories: string[]) => void;
}

export default function FilterSidebar({
  categories,
  priceRange,
  onPriceRangeChange,
  selectedCategories,
  onSelectedCategoriesChange,
}: FilterSidebarProps) {
  
  const handleCategoryChange = (category: string) => {
    const newCategories = selectedCategories.includes(category)
      ? selectedCategories.filter((c) => c !== category)
      : [...selectedCategories, category];
    onSelectedCategoriesChange(newCategories);
  };

  return (
    <aside className="hidden w-72 border-r bg-secondary/50 p-4 md:block">
      <Card className="sticky top-20">
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="mb-4 text-lg font-medium">Price Range</h3>
            <Slider
              min={0}
              max={2000}
              step={10}
              value={priceRange}
              onValueChange={onPriceRangeChange}
              className="w-full"
            />
            <div className="mt-2 flex justify-between text-sm text-muted-foreground">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-medium">Categories</h3>
            <ScrollArea className="h-64">
              <div className="space-y-3 pr-4">
                {categories.map((category) => (
                  <div key={category} className="flex items-center space-x-2">
                    <Checkbox
                      id={category}
                      checked={selectedCategories.includes(category)}
                      onCheckedChange={() => handleCategoryChange(category)}
                    />
                    <Label htmlFor={category} className="capitalize font-normal cursor-pointer">
                      {category.replace(/-/g, ' ')}
                    </Label>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </CardContent>
      </Card>
    </aside>
  );
}
