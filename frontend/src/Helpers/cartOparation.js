import {cartService} from '../Services/cartService.js'
// কার্ট লোড করার ফাংশন
export async function getCartData() {
  try {
    const res = await cartService.getCart()
    return res.data
  } catch (err) {
    const message =
      err?.response?.data?.detail ||
      err?.message ||
      'Failed to load cart.'
    throw new Error(message)
  }
}

// add / update (patch) / delete অপারেশনের জন্য ফাংশন
export async function cartOperation({ action, itemId, data }) {
  // patch বা delete-এর আগে itemId আছে কি না চেক করা
  if ((action === 'update' || action === 'delete') && !itemId) {
    throw new Error('Cart item ID is required for this action.')
  }

  try {
    if (action === 'add') {
      return await cartService.addItem(data)
    }

    if (action === 'update') {
      return await cartService.updateItem(itemId, data)
    }

    if (action === 'delete') {
      return await cartService.deleteItem(itemId)
    }

    throw new Error('Invalid action')
  } catch (err) {
    const message =
      err?.response?.data?.detail ||
      err?.message ||
      'Something went wrong while processing the cart request.'
    throw new Error(message)
  }
}