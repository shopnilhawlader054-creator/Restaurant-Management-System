// src/components/admin/tables/TableGrid.jsx
import React from "react";
import TableCard from "./TableCard";

export default function TableGrid({
  tables = [],
  onEdit,
  onDelete,
  onStatusChange,
  updatingId,
  deletingId,
}) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {tables.map((table) => (
        <TableCard
          key={table.id}
          table={table}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
          updating={updatingId === table.id}
          deleting={deletingId === table.id}
        />
      ))}
    </div>
  );
}