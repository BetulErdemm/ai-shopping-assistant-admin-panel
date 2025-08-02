import React from "react";
import { CiSearch } from "react-icons/ci";

interface TableSearchProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}

const TableSearch: React.FC<TableSearchProps> = ({
  searchTerm,
  setSearchTerm,
}) => {
  return (
    <div className="flex items-center text-xs rounded-full ring-[1.5px] ring-gray-300 px-2">
      <CiSearch size={20} />
      <input
        type="text"
        placeholder="Ara"
        className="outline-none w-[200px] p-2 bg-transparent"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};

export default TableSearch;
