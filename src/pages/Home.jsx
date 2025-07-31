import React from 'react';
import ProductList from '../components/ProductList';

function Home() {
  return (
    <main className="container">
      <h2>All Products</h2>
      <ProductList />
    </main>
  );
}

export default Home;
