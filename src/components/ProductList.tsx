import React from 'react';
import { Product } from '../types';
import './ProductList.css';

interface ProductListProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  selectedCategory?: string;
}

export const ProductList: React.FC<ProductListProps> = ({
  products,
  onProductClick,
  selectedCategory,
}) => {
  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  if (filteredProducts.length === 0) {
    return (
      <div className="product-list-empty">
        <div className="empty-icon">📦</div>
        <p>No products available in this category</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className={`product-card ${!product.inStock ? 'out-of-stock' : ''}`}
            onClick={() => product.inStock && onProductClick(product)}
          >
            {product.image && (
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>
            )}
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-description">{product.description}</p>
              <div className="product-footer">
                <span className="product-price">{formatPrice(product.price)}</span>
                {!product.inStock && (
                  <span className="stock-badge">Out of Stock</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};