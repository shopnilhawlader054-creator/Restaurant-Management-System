import { foodService } from "../services/foodService"


// ১. সব খাবার আনার জন্য আলাদা ফাংশন
export async function getAllFoods() {
  try {
    const res = await foodService.getAll()
    return res.data
  } catch (err) {
    const message =
      err?.response?.data?.detail ||
      err?.message ||
      'Failed to load foods.'
    throw new Error(message)
  }
}

export async function foodOperation({ action, id, data }) {
  // ১. update, patch বা delete-এর আগে id আছে কি না চেক করা
  if ((action === 'update' || action === 'patch' || action === 'delete') && !id) {
    throw new Error('Food ID is required for this action.')
  }

  // ২. try / catch দিয়ে API কল ও এরর হ্যান্ডলিং
  try {
    if (action === 'create') {
      return await foodService.create(data)
    }

    if (action === 'update') {
      return await foodService.update(id, data)
    }

    if (action === 'patch') {
      return await foodService.patch(id, data)
    }

    if (action === 'delete') {
      return await foodService.delete(id)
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