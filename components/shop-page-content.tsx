'use client';

import { Product } from '@/types/types';
import { useState, useMemo } from 'react';
import Header from './header';
import ProductGrid from './product-grid';
import FilterSidebar from './filter-sidebar';

interface ShopContentProps {
    initialProducts: Product[];
}

export default function ShopContent({ initialProducts }: ShopContentProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

    const categories = useMemo(() => {
        const allCategories = initialProducts.map((p) => p.category);
        return [...new Set(allCategories)];
    }, [initialProducts]);

    const filteredProducts = useMemo(() => {
        return initialProducts
            .filter((product) =>
                product.title.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .filter((product) =>
                product.price >= priceRange[0] && product.price <= priceRange[1]
            )
            .filter((product) =>
                selectedCategories.length === 0 || selectedCategories.includes(product.category)
            );
    }, [initialProducts, searchTerm, priceRange, selectedCategories]);

    return (
        <div className="flex min-h-screen w-full flex-col">
            <Header searchTerm={searchTerm} onSearchTermChange={setSearchTerm} />
            <main className="flex flex-1">
                <FilterSidebar
                    categories={categories}
                    priceRange={priceRange}
                    onPriceRangeChange={setPriceRange}
                    selectedCategories={selectedCategories}
                    onSelectedCategoriesChange={setSelectedCategories}
                />
                <div className="flex-1 p-4 md:p-6 lg:p-8">
                    <ProductGrid products={filteredProducts} />
                </div>
            </main>
        </div>
    );
}
