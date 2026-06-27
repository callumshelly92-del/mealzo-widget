import React, { useState } from 'react';
import { CustomerInfo } from '../types';
import './CustomerInfo.css';

interface CustomerInfoProps {
  customerInfo: Partial<CustomerInfo>;
  onUpdateInfo: (info: Partial<CustomerInfo>) => void;
  onSubmit: () => void;
  onBack: () => void;
  isLoading: boolean;
}

export const CustomerInfo: React.FC<CustomerInfoProps> = ({
  customerInfo,
  onUpdateInfo,
  onSubmit,
  onBack,
  isLoading,
}) => {
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerInfo, string>>>({});

  const validateForm = () => {
    const newErrors: Partial<Record<keyof CustomerInfo, string>> = {};

    if (!customerInfo.name?.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!customerInfo.phone?.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\d\s\-()+]{10,}$/.test(customerInfo.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (customerInfo.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerInfo.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit();
    }
  };

  const handleChange = (field: keyof CustomerInfo, value: string) => {
    onUpdateInfo({ [field]: value });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="customer-info">
      <div className="customer-info-header">
        <h2>Contact Information</h2>
        <p>Please provide your details to complete the order</p>
      </div>

      <form onSubmit={handleSubmit} className="customer-info-form">
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            value={customerInfo.name || ''}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="John Doe"
            className={errors.name ? 'error' : ''}
            disabled={isLoading}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number *</label>
          <input
            type="tel"
            id="phone"
            value={customerInfo.phone || ''}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+1 (555) 123-4567"
            className={errors.phone ? 'error' : ''}
            disabled={isLoading}
          />
          {errors.phone && <span className="error-message">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email (Optional)</label>
          <input
            type="email"
            id="email"
            value={customerInfo.email || ''}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="john@example.com"
            className={errors.email ? 'error' : ''}
            disabled={isLoading}
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="address">Delivery Address (Optional)</label>
          <textarea
            id="address"
            value={customerInfo.address || ''}
            onChange={(e) => handleChange('address', e.target.value)}
            placeholder="123 Main St, City, State, ZIP"
            rows={3}
            disabled={isLoading}
          />
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="back-btn"
            onClick={onBack}
            disabled={isLoading}
          >
            ← Back
          </button>
          <button
            type="submit"
            className="submit-btn"
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : 'Continue to Review'}
          </button>
        </div>
      </form>
    </div>
  );
};