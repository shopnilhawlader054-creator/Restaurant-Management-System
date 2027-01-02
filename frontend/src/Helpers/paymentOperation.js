import { paymentService } from '../services/paymentService'

export async function getAllPayments() {
  try {
    const res = await paymentService.getAll()
    return res.data
  } catch (err) {
    const message =
      err?.response?.data?.detail ||
      err?.message ||
      'Failed to load payments.'
    throw new Error(message)
  }
}

export async function paymentOperation({ action, id, data }) {
  const actionsRequiringId = ['updateStatus']
  if (actionsRequiringId.includes(action) && !id) {
    throw new Error('Payment ID is required for this action.')
  }

  try {
    if (action === 'updateStatus') {
      return await paymentService.updateStatus(id, data?.status)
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