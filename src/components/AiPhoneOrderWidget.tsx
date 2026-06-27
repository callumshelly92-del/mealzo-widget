import React, { useMemo } from 'react';
import { WidgetConfig, Product, Order } from '../types';
import { useWidgetState } from '../hooks/useWidgetState';
import { ChatInterface } from './ChatInterface';
import { ProductList } from './ProductList';
import { Cart } from './Cart';
import { CustomerInfo } from './CustomerInfo';
import { OrderConfirmation } from './OrderConfirmation';
import './AiPhoneOrderWidget.css';

interface AIPhoneOrderWidgetProps {
  config: WidgetConfig;
  products?: Product[];
  onOrderSubmit?: (order: Order) => Promise<void>;
}

export const AIPhoneOrderWidget: React.FC<AiPhoneOrderWidgetProps> = ({
  config,
  products = [],
  onOrderSubmit,
}) => {
  const widget = useWidgetState(config);

  const handleOptionClick = async (option: any) => {
    widget.addMessage({
      type: 'user',
      content: option.label,
    });

    // Simulate AI processing delay
    widget.setCurrentStep('welcome');
    
    switch (option.value) {
      case 'browse':
        await handleBrowseProducts();
        break;
      case 'track':
        await handleTrackOrder();
        break;
      case 'help':
        await handleHelp();
        break;
      default:
        widget.addMessage({
          type: 'bot',
          content: "I'm not sure how to help with that. Let me show you what I can do!",
          options: [
            { id: 'browse', label: 'Browse Products', value: 'browse' },
            { id: 'order', label: 'Track Order', value: 'track' },
            { id: 'help', label: 'Get Help', value: 'help' },
          ],
        });
    }
  };

  const handleBrowseProducts = async () => {
    widget.setCurrentStep('category_selection');
    
    // Get unique categories
    const categories = [...new Set(products.map((p) => p.category))];
    
    widget.addMessage({
      type: 'bot',
      content: 'Great! What category are you interested in?',
      options: categories.map((cat) => ({
        id: cat,
        label: cat,
        value: cat,
      })),
    });
  };

  const handleCategorySelect = async (category: string) => {
    widget.addMessage({
      type: 'user',
      content: category,
    });

    widget.setCurrentStep('product_selection');
    
    const categoryProducts = products.filter((p) => p.category === category);
    
    if (categoryProducts.length === 0) {
      widget.addMessage({
        type: 'bot',
        content: `Sorry, we don't have any products in the ${category} category right now. Would you like to browse other categories?`,
        options: [
          { id: 'browse', label: 'Browse All Products', value: 'browse' },
          { id: 'help', label: 'Get Help', value: 'help' },
        ],
      });
      return;
    }

    widget.addMessage({
      type: 'bot',
      content: `Here are our ${category} products. Click on any product to add it to your cart!`,
    });

    // Store selected category in state
    widget.setCurrentStep('product_selection');
  };

  const handleProductClick = (product: Product) => {
    widget.addToCart(product, 1);
    
    widget.addMessage({
      type: 'user',
      content: `I want to order: ${product.name}`,
    });

    widget.addMessage({
      type: 'bot',
      content: `Great choice! I've added ${product.name} to your cart. Would you like to:`,
      options: [
        { id: 'add-more', label: 'Add More Items', value: 'add-more' },
        { id: 'view-cart', label: 'View Cart', value: 'view-cart' },
        { id: 'checkout', label: 'Checkout Now', value: 'checkout' },
      ],
    });
  };

  const handleAddMore = async () => {
    widget.addMessage({
      type: 'user',
      content: 'Add more items',
    });
    await handleBrowseProducts();
  };

  const handleViewCart = async () => {
    widget.addMessage({
      type: 'user',
      content: 'View my cart',
    });

    if (widget.state.cart.length === 0) {
      widget.addMessage({
        type: 'bot',
        content: 'Your cart is empty. Let\'s add some products!',
      });
      await handleBrowseProducts();
      return;
    }

    widget.setCurrentStep('cart');
    widget.addMessage({
      type: 'bot',
      content: `You have ${widget.state.cart.length} item(s) in your cart. Total: $${widget.getCartTotal().toFixed(2)}`,
    });
  };

  const handleCheckout = async () => {
    if (widget.state.cart.length === 0) {
      widget.addMessage({
        type: 'bot',
        content: 'Your cart is empty. Please add some products before checking out.',
      });
      return;
    }

    widget.addMessage({
      type: 'user',
      content: 'Proceed to checkout',
    });

    widget.setCurrentStep('customer_info');
    widget.addMessage({
      type: 'bot',
      content: 'Perfect! Let\'s get your contact information to complete the order.',
    });
  };

  const handleCustomerInfoSubmit = async () => {
    widget.addMessage({
      type: 'user',
      content: 'Submit my information',
    });

    widget.setCurrentStep('order_confirmation');
    widget.addMessage({
      type: 'bot',
      content: 'Great! Please review your order details below.',
    });
  };

  const handleOrderConfirm = async () => {
    widget.addMessage({
      type: 'user',
      content: 'Confirm my order',
    });

    widget.setCurrentStep('order_complete');
    
    const order: Order = {
      id: `ORD-${Date.now()}`,
      items: widget.state.cart,
      total: widget.getCartTotal() * 1.1, // Including tax
      customerInfo: widget.state.customerInfo as any,
      status: 'pending',
      createdAt: new Date(),
    };

    try {
      if (onOrderSubmit) {
        await onOrderSubmit(order);
      }

      widget.addMessage({
        type: 'bot',
        content: `🎉 Excellent! Your order has been confirmed!\n\nOrder ID: ${order.id}\nTotal: $${order.total.toFixed(2)}\n\nWe'll send you a confirmation shortly. Thank you for your order!`,
      });

      widget.clearCart();
      
      // Reset to welcome after a delay
      setTimeout(() => {
        widget.setCurrentStep('welcome');
        widget.addMessage({
          type: 'bot',
          content: "Is there anything else I can help you with?",
          options: [
            { id: 'browse', label: 'Browse Products', value: 'browse' },
            { id: 'order', label: 'Track Order', value: 'track' },
            { id: 'help', label: 'Get Help', value: 'help' },
          ],
        });
      }, 3000);

      config.onOrderComplete?.(order);
    } catch (error) {
      widget.addMessage({
        type: 'bot',
        content: 'Sorry, there was an error processing your order. Please try again or contact support.',
      });
      config.onError?.(error as Error);
    }
  };

  const handleBack = () => {
    const steps: OrderStep[] = [
      'category_selection',
      'product_selection',
      'cart',
      'customer_info',
      'order_confirmation',
    ];
    const currentIndex = steps.indexOf(widget.state.currentStep);
    
    if (currentIndex > 0) {
      widget.setCurrentStep(steps[currentIndex - 1]);
    }
  };

  const handleTrackOrder = async () => {
    widget.addMessage({
      type: 'user',
      content: 'Track my order',
    });

    widget.addMessage({
      type: 'bot',
      content: 'To track your order, please provide your order ID. You can find it in your confirmation email.',
    });
  };

  const handleHelp = async () => {
    widget.addMessage({
      type: 'user',
      content: 'I need help',
    });

    widget.addMessage({
      type: 'bot',
      content: 'I\'m here to help! You can:\n\n• Browse and order products\n• Track your order status\n• Get answers to common questions\n\nWhat would you like to do?',
      options: [
        { id: 'browse', label: 'Browse Products', value: 'browse' },
        { id: 'order', label: 'Track Order', value: 'track' },
        { id: 'help', label: 'Get Help', value: 'help' },
      ],
    });
  };

  const renderContent = () => {
    switch (widget.state.currentStep) {
      case 'welcome':
      case 'category_selection':
      case 'product_selection':
        return (
          <div className="widget-content">
            <ChatInterface
              messages={widget.state.messages}
              onOptionClick={handleOptionClick}
              onSendMessage={(content) => {
                widget.addMessage({
                  type: 'user',
                  content,
                });
                widget.addMessage({
                  type: 'bot',
                  content: "I'm here to help you order products. Please use the options below or type your request!",
                  options: [
                    { id: 'browse', label: 'Browse Products', value: 'browse' },
                    { id: 'order', label: 'Track Order', value: 'track' },
                    { id: 'help', label: 'Get Help', value: 'help' },
                  ],
                });
              }}
              isLoading={widget.state.isLoading}
              placeholder={config.placeholder}
            />
          </div>
        );

      case 'cart':
        return (
          <div className="widget-content">
            <Cart
              items={widget.state.cart}
              onUpdateQuantity={widget.updateQuantity}
              onRemoveItem={widget.removeFromCart}
              onCheckout={handleCheckout}
              onContinueShopping={handleAddMore}
            />
          </div>
        );

      case 'customer_info':
        return (
          <div className="widget-content">
            <CustomerInfo
              customerInfo={widget.state.customerInfo}
              onUpdateInfo={widget.updateCustomerInfo}
              onSubmit={handleCustomerInfoSubmit}
              onBack={handleBack}
              isLoading={widget.state.isLoading}
            />
          </div>
        );

      case 'order_confirmation':
        return (
          <div className="widget-content">
            <OrderConfirmation
              items={widget.state.cart}
              customerInfo={widget.state.customerInfo}
              total={widget.getCartTotal()}
              onConfirm={handleOrderConfirm}
              onBack={handleBack}
              isLoading={widget.state.isLoading}
            />
          </div>
        );

      case 'order_complete':
        return (
          <div className="widget-content">
            <ChatInterface
              messages={widget.state.messages}
              onOptionClick={handleOptionClick}
              onSendMessage={(content) => {
                widget.addMessage({
                  type: 'user',
                  content,
                });
                widget.addMessage({
                  type: 'bot',
                  content: "Thank you for your order! Is there anything else I can help you with?",
                  options: [
                    { id: 'browse', label: 'Browse Products', value: 'browse' },
                    { id: 'order', label: 'Track Order', value: 'track' },
                    { id: 'help', label: 'Get Help', value: 'help' },
                  ],
                });
              }}
              isLoading={widget.state.isLoading}
              placeholder={config.placeholder}
            />
          </div>
        );

      default:
        return null;
    }
  };

  const primaryColor = config.primaryColor || '#007bff';
  const secondaryColor = config.secondaryColor || '#6c757d';

  const widgetStyles = useMemo(() => ({
    '--primary-color': primaryColor,
    '--secondary-color': secondaryColor,
  } as React.CSSProperties), [primaryColor, secondaryColor]);

  return (
    <div
      className={`ai-phone-order-widget ${widget.state.isOpen ? 'open' : 'closed'} ${config.position || 'bottom-right'}`}
      style={widgetStyles}
    >
      {widget.state.isOpen && (
        <div className="widget-container">
          <div className="widget-header">
            <div className="header-content">
              <div className="header-icon">📱</div>
              <div className="header-text">
                <h3>{config.title || 'AI Order Assistant'}</h3>
                <p>{config.subtitle || 'How can I help you today?'}</p>
              </div>
            </div>
            <button
              className="close-button"
              onClick={widget.toggleWidget}
              aria-label="Close widget"
            >
              ×
            </button>
          </div>
          <div className="widget-body">
            {renderContent()}
          </div>
          {widget.getCartCount() > 0 && widget.state.currentStep !== 'cart' && (
            <div className="cart-indicator" onClick={handleViewCart}>
              <span className="cart-icon">🛒</span>
              <span className="cart-count">{widget.getCartCount()}</span>
            </div>
          )}
        </div>
      )}
      <button
        className={`widget-toggle-button ${widget.state.isOpen ? 'hidden' : ''}`}
        onClick={widget.toggleWidget}
        aria-label="Open widget"
      >
        <span className="toggle-icon">💬</span>
        {widget.getCartCount() > 0 && (
          <span className="toggle-cart-count">{widget.getCartCount()}</span>
        )}
      </button>
    </div>
  );
};

export type { OrderStep } from '../types';