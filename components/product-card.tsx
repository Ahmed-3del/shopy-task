'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart } from 'lucide-react';
import { Product } from '@/types/types';
import { addProduct } from '@/store/slices/cart-slice';
import { toast } from 'sonner';
import { useAppDispatch } from '@/store/store';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const dispatch = useAppDispatch();
    const handleAddToCart = () => {
        dispatch(addProduct(product));
        console.log('Rendering ProductCard for:', product);

        toast.success(`${product.title} added to cart!`);
    };

    return (
        <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <CardHeader className="p-0">
                <div className="relative aspect-video w-full">
                    <Image
                        src={product.thumbnail}
                        alt={product.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                        data-ai-hint="product image"
                    />
                </div>
            </CardHeader>
            <CardContent className="p-4 flex-grow">
                <CardTitle className="text-lg leading-tight mb-2 h-10 line-clamp-2">{product.title}</CardTitle>
                <p className="text-sm text-muted-foreground capitalize">{product.category.replace(/-/g, ' ')}</p>
            </CardContent>
            <CardFooter className="flex items-center justify-between p-4 pt-0">
                <p className="text-xl font-bold">${product.price.toFixed(2)}</p>
                <Button onClick={handleAddToCart} variant="secondary" className="bg-primary/90 text-primary-foreground hover:bg-primary">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                </Button>
            </CardFooter>
        </Card>
    );
}
