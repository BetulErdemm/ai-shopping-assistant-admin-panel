import React from "react";
import { column } from "@/types/type";

interface TableProps {
  columns: column[];
  renderRow: (item: any, index: number) => React.ReactNode; // Update this line
  data: any[];
}

const Table: React.FC<TableProps> = ({ columns, renderRow, data }) => {
  return (
    <div className="overflow-auto customScrollbar max-h-[650px] rounded-md">
      <table className="w-full min-w-[1300px]">
        <thead className="sticky top-0 z-10 bg-slate-200 h-16">
          <tr className="text-left text-gray-500 text-sm whitespace-nowrap">
            {columns.map((col) => (
              <th key={col.accessor} className="p-4">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{data.map((item, index) => renderRow(item, index))}</tbody>
      </table>
    </div>
  );
};

export default Table;
