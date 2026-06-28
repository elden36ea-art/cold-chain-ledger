import { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Inventory } from './components/Inventory';
import { Sales } from './components/Sales';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Product, Sale } from './types';
import { Toaster } from './components/ui/sonner';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useLocalStorage<Product[]>('2et-products-v1', []);
  const [sales, setSales] = useLocalStorage<Sale[]>('2et-sales-v1', []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard products={products} sales={sales} />;
      case 'inventory':
        return <Inventory products={products} setProducts={setProducts} />;
      case 'sales':
        return <Sales products={products} setProducts={setProducts} sales={sales} setSales={setSales} />;
      case 'reports':
        return <Dashboard products={products} sales={sales} showOnlyCharts />;
      default:
        return <Dashboard products={products} sales={sales} />;
    }
  };

  return (
    <>
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        {renderContent()}
      </Layout>
      <Toaster />
    </>
  );
}

export default App;
