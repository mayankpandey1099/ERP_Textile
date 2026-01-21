// StockInTable.tsx

import { Table } from "antd";
import React, { useState, useEffect, useRef } from "react";

interface RowData {
  key: string;
  meter: string;
  weight: number;
  color: string;
}

interface StockTableProps {
  data: RowData[];
  index: number;
  onSelectedRowChange: (index: any, selectedRowKeys: any) => void;
}

const StockInTable: React.FC<StockTableProps> = ({
  data,
  index,
  onSelectedRowChange,
}) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[] | any>([]);
  const initialRender = useRef(true);

  // Use useEffect to handle parent notification, but only after initial render
  useEffect(() => {
    // Skip the first render to prevent initial update
    if (initialRender.current) {
      initialRender.current = false;
      return;
    }

    // Add check to avoid unnecessary updates
    const selectedRows = data.filter((row) => selectedRowKeys.includes(row.key));
    onSelectedRowChange(index, selectedRows);
  }, [selectedRowKeys]); // Only depend on selectedRowKeys

  const columns = [
    {
      title: "Meter",
      dataIndex: "meter",
    },
    {
      title: "Weight",
      dataIndex: "weight",
    },
  ];

  const rowSelection: any = {
    selectedRowKeys,
    onChange: (keys: any) => {
      setSelectedRowKeys(keys);
    },
    getCheckboxProps: (record: any) => ({
      disabled: record.lotNo,
    }),
  };

  return (
    <div className="flex flex-col">
      <Table
        size="small"
        dataSource={data}
        columns={columns}
        pagination={false}
        rowSelection={rowSelection}
        rowClassName="custom-table-row"
        onRow={(record) => {
          return {
            style: {
              backgroundColor: record.color !== '' ? record.color : "white",
              color: record.color !== '' ? getContrastColor(record.color) : "black",
              fontWeight: "bold",
            },
          };
        }}
      />
    </div>
  );
};

export default StockInTable;

export const getContrastColor = (bgColor: string): string => {
  // Rest of your color functions remain the same
  const getRGB = (c: string): number => {
    const parsedValue = parseInt(c, 16);
    return isNaN(parsedValue) ? 0 : parsedValue;
  };

  const getsRGB = (c: string): number => {
    return getRGB(c) / 255 <= 0.03928
      ? getRGB(c) / 255 / 12.92
      : Math.pow((getRGB(c) / 255 + 0.055) / 1.055, 2.4);
  };

  const getLuminance = (hexColor: string): number => {
    return (
      0.2126 * getsRGB(hexColor.substr(1, 2)) +
      0.7152 * getsRGB(hexColor.substr(3, 2)) +
      0.0722 * getsRGB(hexColor.substr(-2))
    );
  };

  const getContrast = (f: string, b: string): number => {
    const L1 = getLuminance(f);
    const L2 = getLuminance(b);
    return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
  };

  const getTextColor = (bgColor: string): string => {
    const whiteContrast = getContrast(bgColor, "#ffffff");
    const blackContrast = getContrast(bgColor, "#000000");
    return whiteContrast > blackContrast ? "#ffffff" : "#000000";
  };

  return getTextColor(bgColor);
};