// src/Helpers/tableOperation.js
import { tableService } from "../services/tableservice";

export async function getAllTables() {
  try {
    const res = await tableService.getAll();
    return res.data;
  } catch (err) {
    const message =
      err?.response?.data?.detail ||
      err?.message ||
      "Failed to load tables.";
    throw new Error(message);
  }
}

export async function tableOperation({ action, id, data }) {
  if (
    ["getById", "update", "delete", "updateStatus"].includes(action) &&
    !id
  ) {
    throw new Error("Table ID is required for this action.");
  }

  try {
    if (action === "create") {
      return await tableService.create(data);
    }

    if (action === "getById") {
      return await tableService.getById(id);
    }

    if (action === "update") {
      return await tableService.update(id, data);
    }

    if (action === "delete") {
      return await tableService.delete(id);
    }

    if (action === "updateStatus") {
      return await tableService.updateStatus(id, data);
    }

    throw new Error("Invalid action");
  } catch (err) {
    const message =
      err?.response?.data?.detail ||
      err?.message ||
      "Something went wrong while processing the request.";
    throw new Error(message);
  }
}