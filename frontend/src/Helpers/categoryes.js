import { categoryService } from "../services/categoryService";
// ১. সব ক্যাটাগরি আনার ফাংশন (শুধু data রিটার্ন করবে)
export async function getAllCategories() {
  try {
    const res = await categoryService.getAll();
    return res.data;
  } catch (err) {
    const message =
      err?.response?.data?.detail ||
      err?.message ||
      "Failed to load categories.";
    throw new Error(message);
  }
}

// ২. Create / Update / Delete ফাংশন
export async function categoryOperation({ action, id, data }) {
  if ((action === "update" || action === "delete") && !id) {
    throw new Error("Category ID is required for this action.");
  }

  try {
    if (action === "create") {
      const res = await categoryService.create(data);
      return res.data;
    }

    if (action === "update") {
      const res = await categoryService.update(id, data);
      return res.data;
    }

    if (action === "delete") {
      const res = await categoryService.delete(id);
      return res.data;
    }

    throw new Error("Invalid action");
  } catch (err) {
    const message =
      err?.response?.data?.detail ||
      err?.message ||
      "Something went wrong while processing the category request.";
    throw new Error(message);
  }
}