import React, { createContext, useContext, useState, ReactNode } from 'react';

interface OrderItem {
  id: number;
  name: string;
  price: string;
  category: string;
  image: any;
  badge?: string;
  quantity: number;
  orderDate: string;
  status: 'Pending' | 'Confirmed' | 'Delivered';
}

interface OrderContextType {
  orders: OrderItem[];
  addOrder: (item: Omit<OrderItem, 'id' | 'orderDate' | 'status' | 'quantity'>) => void;
  removeOrder: (id: number) => void;
  updateOrderStatus: (id: number, status: OrderItem['status']) => void;
  clearOrders: () => void;
  getOrderCount: () => number;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<OrderItem[]>([]);

  const addOrder = (item: Omit<OrderItem, 'id' | 'orderDate' | 'status' | 'quantity'>) => {
    const newOrder: OrderItem = {
      ...item,
      id: Date.now(),
      quantity: 1,
      orderDate: new Date().toLocaleDateString(),
      status: 'Pending',
    };
    
    setOrders(prevOrders => [...prevOrders, newOrder]);
    console.log("✅ Order placed:" + item.name);
  };

  const removeOrder = (id: number) => {
    setOrders(prevOrders => prevOrders.filter(order => order.id !== id));
    console.log("🗑️ Order removed:", id);
  };

  const updateOrderStatus = (id: number, status: OrderItem['status']) => {
    setOrders(prevOrders => 
      prevOrders.map(order => 
        order.id === id ? { ...order, status } : order
      )
    );
    console.log("📦 Order status updated:", id, status);
  };

  const clearOrders = () => {
    setOrders([]);
    console.log("🧹 All orders cleared");
  };

  const getOrderCount = () => {
    return orders.length;
  };

  return (
    <OrderContext.Provider value={{
      orders,
      addOrder,
      removeOrder,
      updateOrderStatus,
      clearOrders,
      getOrderCount,
    }}>
      {children}
    </OrderContext.Provider>
  );
};
