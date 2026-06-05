import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { useAppDispatch, useAppSelector } from '../store';
import { ordersApi } from '../store/api/ordersApi';


const SOCKET_URL = 'http://localhost:3001'; 

export function useOrderSocket() {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state: any) => state.auth?.token) || localStorage.getItem('token');

  useEffect(() => {
    if (!token) return;

    const socket = io(SOCKET_URL, {
      auth: { token },
      transports: ['websocket'],
    });

    socket.on('connect', () => {
      console.log('Connected to orders socket');
    });

    const invalidateList = () => {
      dispatch(ordersApi.util.invalidateTags([{ type: 'Order', id: 'LIST' }]));
    };

    const invalidateOrder = (orderId: string) => {
      dispatch(ordersApi.util.invalidateTags([{ type: 'Order', id: orderId }, { type: 'Order', id: 'LIST' }]));
    };

    socket.on('newOrder', () => {
      invalidateList();
    });

    socket.on('orderStatusUpdated', (data: { orderId: string; status: string }) => {
      if (data && data.orderId) invalidateOrder(data.orderId);
      else invalidateList();
    });

    socket.on('ORDER_ASSIGNED', (data: any) => {
      if (data && data.orderId) invalidateOrder(data.orderId);
      else if (data && data._id) invalidateOrder(data._id);
      else invalidateList();
    });

    socket.on('DRIVER_LOCATION_UPDATED', () => {
      // Since location changes often, maybe don't invalidate entire list, but 
      // if we have specific order caching, we can invalidate it.
      // Easiest is to force refresh so order details get latest location.
      invalidateList();
    });

    socket.on('ORDER_PICKED_UP', () => invalidateList());
    socket.on('ORDER_DELIVERED', () => invalidateList());

    return () => {
      socket.disconnect();
    };
  }, [dispatch, token]);
}
