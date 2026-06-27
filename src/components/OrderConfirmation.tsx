import React from 'react';
import { CartItem, CustomerInfo } from '../types';
import './OrderConfirmation.css';

interface OrderConfirmationProps {
  items: CartItem[];
  customerInfo: Partial<CustomerInfo>;
  total: number;
  onConfirm: () => void;
  onBack: () => void;
  isLoading: boolean;
}

export const OrderConfirmation: React.FC<OrderConfirmationProps> = ({
  items,
  customerInfo,
  total,
  onConfirm,
  onBack,
  isLoading,
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  return (
    <div className="order-confirmation">
      <div className="confirmation-header">
        <h2>Order Summary</h2>
        <p>Please review your order before confirming</p>
      </div>

      <div className="confirmation-content">
        <div className="section">
          <h3>Items ({items.length})</h3>
          <div className="items-list">
            {items.map((item) => (
              <div key={item.product.id} className="confirmation-item">
                <div className="item-info">
                  <span className="item-name">{item.product.name}</span>
                  <span className="item-quantity">x{item.quantity}</span>
                </div>
                <span className="item-price">
                  {formatPrice(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="section">
          <h3>Contact Information</h3>
          <div className="info-list">
            <div className="info-item">
              <span className="info-label">Name:</span>
              <span className="info-value">{customerInfo.name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Phone:</span>
              <span className="info-value">{customerInfo.phone}</span>
            </div>
            {customerInfo.email && (
              <div className="info-item">
                <span className="info-label">Email:</span>
                <span className="info-value">{customerInfo.email}</span>
              </div>
            )}
            {customerInfo.address && (
              <div className="info-item">
                <span className="info-label">Address:</span>
                <span className="info-value">{customerInfo.address}</span>
              </div>
            )}
          </div>
        </div>

        <div className="section total-section">
          <div className="total-row">
            <span>Subtotal:</span>
            <span>{formatPrice(total)}</span>
          </div>
          <div className="total-row">
            <span>Tax (estimated):</span>
            <span>{formatPrice(total * 0.1)}</span>
          </div>
          <div className="total-row grand-total">
            <span>Total:</span>
            <span>{formatPrice(total * 1.1)}</span>
          </div>
        </div>
      </div>

      <div className="confirmation-actions">
        <button
          type="button"
          className="back-btn"
          onClick={onBack}
          disabled={isLoading}
        >
          ← Back
        </button>
        <button
          type="button"
          className="confirm-btn"
          onClick={onConfirm}
          disabled={isLoading}
        >
          {isLoading ? 'Processing...' : '✓ Confirm Order'}
        </button>
      </div>
    </div>
  );
};