import React, { useState } from 'react';
import { Product, Sale, SaleItem } from '@/types';
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  Printer, 
  CheckCircle2,
  Search,
  User
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { toast } from 'sonner';

interface SalesProps {
  products: Product[];
  setProducts: (products: Product[]) => void;
  sales: Sale[];
  setSales: (sales: Sale[]) => void;
}

export function Sales({ products, setProducts, sales, setSales }: SalesProps) {
  const [cart, setCart] = useState<SaleItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [showReceipt, setShowReceipt] = useState(false);
  const [currentSale, setCurrentSale] = useState<Sale | null>(null);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) && p.stock > 0
  );

  const addToCart = (product: Product) => {
    const existing = cart.find(item => item.productId === product.id);
    if (existing) {
      if (existing.quantity >= product.stock) {
        toast.error('Not enough stock available');
        return;
      }
      setCart(cart.map(item => 
        item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, {
        productId: product.id,
        name: product.name,
        quantity: 1,
        price: product.sellingPrice,
        cost: product.costPrice
      }]);
    }
  };

  const updateQuantity = (productId: string, delta: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    setCart(cart.map(item => {
      if (item.productId === productId) {
        const newQty = item.quantity + delta;
        if (newQty <= 0) return item;
        if (newQty > product.stock) {
          toast.error('Maximum stock reached');
          return item;
        }
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.productId !== productId));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalCost = cart.reduce((sum, item) => sum + (item.cost * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error('Cart is empty');
      return;
    }

    const sale: Sale = {
      id: `INV-${Date.now().toString().slice(-6)}`,
      items: [...cart],
      total,
      totalCost,
      profit: total - totalCost,
      timestamp: new Date().toISOString(),
      customerName: customerName || 'Walk-in Customer'
    };

    // Update stock
    const updatedProducts = products.map(p => {
      const cartItem = cart.find(item => item.productId === p.id);
      if (cartItem) {
        return { ...p, stock: p.stock - cartItem.quantity };
      }
      return p;
    });

    setProducts(updatedProducts);
    setSales([sale, ...sales]);
    setCurrentSale(sale);
    setShowReceipt(true);
    toast.success('Sale completed successfully');
    
    // Reset
    setCart([]);
    setCustomerName('');
  };

  const handlePrint = () => {
    window.print();
  };

  if (showReceipt && currentSale) {
    return (
      <div className="flex flex-col items-center gap-6 p-4">
        <div className="bg-white p-8 rounded-xl shadow-lg border w-full max-w-2xl print:shadow-none print:border-none print:p-0" id="receipt">
          <div className="text-center mb-8">
            <div className="flex flex-col items-center mb-4">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a2bd34e-0d35-4e2d-9b0c-2b4dd8cd84bd/2et-frozen-foods-logo-f179ddd6-1782636810803.webp" 
                alt="2ET FROZEN FOODS Logo" 
                className="w-20 h-20 mb-2 object-contain"
              />
              <h1 className="text-3xl font-bold text-brand-blue uppercase tracking-tight">2ET FROZEN FOODS</h1>
              <p className="text-slate-500 font-medium">Freshness Delivered. Quality Frozen Products.</p>
            </div>
            <div className="mt-4 border-y py-2 flex justify-between text-sm">
              <span>Invoice: <strong>{currentSale.id}</strong></span>
              <span>Date: {new Date(currentSale.timestamp).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold text-slate-800 mb-1">Customer Details:</h3>
            <p className="text-slate-600">{currentSale.customerName}</p>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead className="text-center">Qty</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {currentSale.items.map((item, idx) => (
                <TableRow key={idx}>
                  <TableCell>{item.name}</TableCell>
                  <TableCell className="text-center">{item.quantity}</TableCell>
                  <TableCell className="text-right">GH₵{item.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right">GH₵{(item.price * item.quantity).toFixed(2)}</TableCell>
                </TableRow>
              ))}
              <TableRow className="border-t-2">
                <TableCell colSpan={3} className="text-right font-bold text-lg">Total Amount</TableCell>
                <TableCell className="text-right font-bold text-lg text-brand-orange">
                  GH₵{currentSale.total.toFixed(2)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>

          <div className="mt-12 text-center text-sm text-slate-400">
            <p>Thank you for your business!</p>
            <p>Goods once sold are not returnable.</p>
          </div>
        </div>

        <div className="flex gap-4 no-print">
          <Button onClick={handlePrint} className="bg-brand-blue hover:bg-blue-800 text-white gap-2">
            <Printer className="w-4 h-4" /> Print Receipt
          </Button>
          <Button variant="outline" onClick={() => setShowReceipt(false)}>
            Close & New Sale
          </Button>
        </div>

        <style>{`
          @media print {
            .no-print { display: none !important; }
            body { background: white !important; }
            main { padding: 0 !important; }
            header, aside { display: none !important; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
      {/* Product Selection */}
      <div className="lg:col-span-7 space-y-4 flex flex-col overflow-hidden">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input 
            placeholder="Search products to add..." 
            className="pl-10 h-12 text-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 overflow-y-auto pr-2 pb-4">
          {filteredProducts.map(product => (
            <button
              key={product.id}
              onClick={() => addToCart(product)}
              className="bg-white p-4 rounded-xl border border-slate-200 text-left hover:border-brand-orange hover:ring-1 hover:ring-brand-orange transition-all shadow-sm group"
            >
              <div className="font-semibold text-slate-800 group-hover:text-brand-orange truncate">{product.name}</div>
              <div className="text-xs text-slate-500 mb-2">{product.category}</div>
              <div className="flex justify-between items-end">
                <span className="text-brand-blue font-bold">GH₵{product.sellingPrice.toFixed(2)}</span>
                <span className="text-[10px] bg-slate-100 px-1.5 rounded uppercase font-medium">Stock: {product.stock}</span>
              </div>
            </button>
          ))}
          {filteredProducts.length === 0 && (
            <div className="col-span-full h-40 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed rounded-xl">
              <ShoppingCart className="w-8 h-8 mb-2 opacity-20" />
              <p>No available products found</p>
            </div>
          )}
        </div>
      </div>

      {/* Cart / POS */}
      <div className="lg:col-span-5 flex flex-col h-full overflow-hidden">
        <Card className="flex flex-col h-full shadow-lg border-brand-blue/10">
          <CardHeader className="bg-slate-50 border-b py-4">
            <CardTitle className="text-slate-800 flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-brand-orange" />
              Current Order
            </CardTitle>
          </CardHeader>
          
          <CardContent className="flex-1 overflow-y-auto p-0">
            <Table>
              <TableHeader className="bg-slate-50/50 text-[10px] uppercase">
                <TableRow>
                  <TableHead className="h-8">Item</TableHead>
                  <TableHead className="h-8 text-center">Qty</TableHead>
                  <TableHead className="h-8 text-right">Price</TableHead>
                  <TableHead className="h-8 text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cart.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="h-40 text-center text-slate-400 italic">
                      Your cart is empty
                    </TableCell>
                  </TableRow>
                ) : (
                  cart.map((item) => (
                    <TableRow key={item.productId} className="group">
                      <TableCell className="py-2">
                        <div className="font-medium text-slate-700">{item.name}</div>
                      </TableCell>
                      <TableCell className="py-2">
                        <div className="flex items-center justify-center gap-2">
                          <button onClick={() => updateQuantity(item.productId, -1)} className="p-1 rounded bg-slate-100 hover:bg-slate-200">
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.productId, 1)} className="p-1 rounded bg-slate-100 hover:bg-slate-200">
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </TableCell>
                      <TableCell className="py-2 text-right text-sm">
                        GH₵{(item.price * item.quantity).toFixed(2)}
                      </TableCell>
                      <TableCell className="py-2 text-right">
                        <button onClick={() => removeFromCart(item.productId)} className="text-slate-300 hover:text-red-500">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>

          <CardFooter className="flex flex-col gap-4 bg-slate-50 border-t p-6">
            <div className="w-full space-y-3">
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input 
                  placeholder="Customer Name (Optional)" 
                  className="pl-10"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>
              
              <div className="flex justify-between items-center text-lg font-bold border-t pt-3">
                <span className="text-slate-600 uppercase text-sm tracking-wider">Total Amount</span>
                <span className="text-brand-blue text-2xl">GH₵{total.toFixed(2)}</span>
              </div>
            </div>
            
            <Button 
              onClick={handleCheckout} 
              disabled={cart.length === 0}
              className="w-full h-14 text-lg bg-brand-orange hover:bg-orange-600 text-white font-bold gap-2 shadow-lg active:scale-95 transition-transform"
            >
              <CheckCircle2 className="w-6 h-6" />
              COMPLETE SALE
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
