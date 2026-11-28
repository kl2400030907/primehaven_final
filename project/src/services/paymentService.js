
import { BASE_URL } from "./apiClient";
import { DEMO_DATA_MODE, demoData } from "./demoData";

const DEMO_MODE = false

const UNAVAILABLE_MESSAGE =
  "Real payment processing is not configured. Preview records cannot be used to charge or confirm payments."

export const paymentService = {
  isDemoMode: () => DEMO_MODE,

  createOrder: async () => {
    throw new Error(UNAVAILABLE_MESSAGE)
  },

  verify: async () => {
    throw new Error(UNAVAILABLE_MESSAGE)
  },

  openCheckout: async () => {
    throw new Error(UNAVAILABLE_MESSAGE)
  },

  list: async (params) => {
    if (DEMO_DATA_MODE) {
      return demoData.payments.list(params);
    }
    throw new Error(UNAVAILABLE_MESSAGE);
  },

  get: async (id) => {
    if (DEMO_DATA_MODE) {
      return demoData.payments.get(id);
    }
    throw new Error(UNAVAILABLE_MESSAGE);
  },

  baseConfig: {
    BASE_URL,
    DEMO_MODE
  }
};
