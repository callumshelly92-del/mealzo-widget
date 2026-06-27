import { useState, useCallback, useEffect } from 'react';
import { Message, WidgetState, OrderStep, CartItem, CustomerInfo } from '../types';

export const useWidgetState = (config: any) => {
  const [state, setState] = useState<WidgetState>({
    isOpen: false,
    messages: [],
    currentStep: 'welcome',
    cart: [],
    customerInfo: {},
    isLoading: false,
  });

  const addMessage = useCallback((message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...message,
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
    };

    setState((prev: WidgetState) => ({
      ...prev,
      messages: [...prev.messages, newMessage],
    }));

    return newMessage;
  }, []);

  const setCurrentStep = useCallback((step: OrderStep) => {
    setState((prev: WidgetState) => ({
      ...prev,
      currentStep: step,
    }));
  }, []);

  const addToCart = useCallback((product: any, quantity: number = 1) => {
    setState((prev: WidgetState) => {
      const existingItem = prev.cart.find((item: CartItem) => item.product.id === product.id);

      if (existingItem) {
        const updatedCart = prev.cart.map((item: CartItem) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
        return { ...prev, cart: updatedCart };
      }

      return {
        ...prev,
        cart: [...prev.cart, { product, quantity }],
      };
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setState((prev: WidgetState) => ({
      ...prev,
      cart: prev.cart.filter((item: CartItem) => item.product.id !== productId),
    }));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setState((prev: WidgetState) => ({
      ...prev,
      cart: prev.cart.map((item: CartItem) =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    }));
  }, [removeFromCart]);

  const updateCustomerInfo = useCallback((info: Partial<CustomerInfo>) => {
    setState((prev: WidgetState) => ({
      ...prev,
      customerInfo: { ...prev.customerInfo, ...info },
    }));
  }, []);

  const clearCart = useCallback(() => {
    setState((prev: WidgetState) => ({
      ...prev,
      cart: [],
      currentStep: 'welcome',
      customerInfo: {},
    }));
  }, []);

  const toggleWidget = useCallback(() => {
    setState((prev: WidgetState) => {
      const newIsOpen = !prev.isOpen;

      if (newIsOpen && prev.messages.length === 0) {
        // Initialize with welcome message
        const welcomeMessage = config.welcomeMessage || 
          "Hi! 👋 I'm your AI ordering assistant. How can I help you today?";
        
        setTimeout(() => {
          addMessage({
            type: 'bot',
            content: welcomeMessage,
            options: [
              { id: 'browse', label: 'Browse Products', value: 'browse' },
              { id: 'order', label: 'Track Order', value: 'track' },
              { id: 'help', label: 'Get Help', value: 'help' },
            ],
          });
        }, 500);
      }

      return { ...prev, isOpen: newIsOpen };
    });
  }, [config.welcomeMessage, addMessage]);

  const getCartTotal = useCallback(() => {
    return state.cart.reduce((total: number, item: CartItem) => total + item.product.price * item.quantity, 0);
  }, [state.cart]);

  const getCartCount = useCallback(() => {
    return state.cart.reduce((count: number, item: CartItem) => count + item.quantity, 0);
  }, [state.cart]);

  return {
    state,
    addMessage,
    setCurrentStep,
    addToCart,
    removeFromCart,
    updateQuantity,
    updateCustomerInfo,
    clearCart,
    toggleWidget,
    getCartTotal,
    getCartCount,
  };
};