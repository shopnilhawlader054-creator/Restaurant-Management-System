import { orderService } from '../services/orderService'

// ১. সব অর্ডার আনার জন্য আলাদা ফাংশন
export async function getAllOrders() {
  try {
    const res = await orderService.getAll()
    return res.data
  } catch (err) {
    const message =
      err?.response?.data?.detail ||
      err?.message ||
      'Failed to load orders.'
    throw new Error(message)
  }
}

export async function orderOperation({ action, id, data }) {
  // ১. getById-এর আগে id আছে কি না চেক করা
  const actionsRequiringId = ['getById', 'cancel', 'update', 'billPdf']
if (actionsRequiringId.includes(action) && !id){
    throw new Error('Order ID is required for this action.')
  }

  // ২. try / catch দিয়ে API কল ও এরর হ্যান্ডলিং
  try {
    if (action === 'create') {
      return await orderService.create(data)
    }

    if (action === 'getById') {
      return await orderService.getById(id)
    }

    if (action === 'cancel') {
      return await orderService.cancel(id)
    }

    if (action === 'update') {
      return await orderService.update(id, data)
    }

    if (action === 'billPdf') {
      return await orderService.billPdf(id)
    }

    throw new Error('Invalid action')
  } catch (err) {
    const message =
      err?.response?.data?.detail ||
      err?.message ||
      'Something went wrong while processing the request.'
    throw new Error(message)
  }
}