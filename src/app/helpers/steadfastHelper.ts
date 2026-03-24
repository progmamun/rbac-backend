import axios from 'axios';
import { envVars } from '../config/env';

const BASE_URL = 'https://portal.packzy.com/api/v1';

type ISteadfastOrderPayload = {
  invoice: string;
  recipient_name: string;
  recipient_phone: string;
  alternative_phone?: string;
  recipient_email?: string;
  recipient_address: string;
  item_description?: string;
  cod_amount: number;
  note?: string;
  total_lot?: number;
  delivery_type?: number; //0 Home Delivery , 1 Point Delivery
};

const createOrder = async (payload: ISteadfastOrderPayload) => {
  try {
    const response = await axios.post(`${BASE_URL}/create_order`, payload, {
      headers: {
        'Api-Key': envVars.STEADFAST_API_KEY,
        'Secret-Key': envVars.STEADFAST_SECRET_KEY,
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    console.error(
      'Steadfast Error: Failed to create order',
      error instanceof Error ? error.message : 'Unknown error'
    );
    throw new Error('Failed to create order in Courier service');
  }
};

const checkStatus = async (consignmentId: string) => {
  try {
    const response = await axios.get(`${BASE_URL}/status_by_cid/${consignmentId}`, {
      headers: {
        'Api-Key': envVars.STEADFAST_API_KEY,
        'Secret-Key': envVars.STEADFAST_SECRET_KEY,
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    return null; // Fail gracefully
  }
};

export const SteadfastHelper = {
  createOrder,
  checkStatus,
};
