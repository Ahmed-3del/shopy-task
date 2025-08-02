'use client';

import { ShoppingCart, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectCartItemCount } from '@/store/slices/cart-slice';
import CartSheet from './cart-sheet';

interface HeaderProps {
    searchTerm: string;
    onSearchTermChange: (term: string) => void;
}

export default function Header({ searchTerm, onSearchTermChange }: HeaderProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const itemCount = useSelector(selectCartItemCount);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
        <div className="flex items-center gap-2">
            <h1 className="text-2xl font-headline text-foreground">Owais-shop</h1>
        </div>
        <div className="relative flex-1 md:grow-0">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search products..."
            className="w-full rounded-lg bg-secondary pl-8 md:w-[200px] lg:w-[320px]"
            value={searchTerm}
            onChange={(e) => onSearchTermChange(e.target.value)}
          />
        </div>
        <div className="ml-auto">
          <Button variant="outline" size="icon" className="relative" onClick={() => setIsCartOpen(true)}>
            <ShoppingCart className="h-5 w-5" />
            <span className="sr-only">Open Cart</span>
            {itemCount > 0 && (
              <Badge variant="destructive" className="absolute -top-2 -right-2 h-6 w-6 rounded-full flex items-center justify-center p-0">
                {itemCount}
              </Badge>
            )}
          </Button>
        </div>
      </header>
      <CartSheet open={isCartOpen} onOpenChange={setIsCartOpen} />
    </>
  );
}
