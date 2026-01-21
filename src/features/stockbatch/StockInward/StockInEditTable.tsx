// StockInTable.tsx

import { Table } from "antd";
import React, { useEffect, useRef, useState } from "react";
import { DeleteOutlined } from "@ant-design/icons";

interface StockItem {
  key: number;
  meter: number;
  serialNumber: number;
  weight: number;
  pchallanNumber: string;
}

const StockInEditTable: React.FC<any> = ({
  activeNumber,
  stockInTableValue,
  setStockInTableValue,
}: {
  activeNumber: any;
  stockInTableValue: any;
  setStockInTableValue: any;
}) => {
  const mainRef = useRef<any>(null);
  const [data, setData] = useState<any>([]);


  useEffect(() => {
    const selectedObjects = stockInTableValue.flatMap((array: any) =>
      array.filter((obj: any) => obj.lotNo === activeNumber)
    );
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setData(selectedObjects);
  }, [activeNumber, stockInTableValue]);

  const removeHandler = (key: number, pChallan: any): void => {
    const batchDataValue = stockInTableValue.map((data: any[]) => {
      return data.map((item: any) => {
        if (item.key === key && item.pchallanNumber === pChallan) {
          return {
            ...item,
            color: "",
            lotNo: "",
          };
        }
        return item;
      });
    });
    setStockInTableValue(batchDataValue);
  };

  const columns = [
    {
      title: "PChallan",
      dataIndex: "pchallanNumber",
      key: "pchallanNumber",
    },
    {
      title: "Taka No",
      dataIndex: "taka",
      key: "taka",
    },
    {
      title: "Mtr",
      dataIndex: "meter",
      key: "meter",
    },
    {
      title: "Wt",
      dataIndex: "weight",
      key: "weight",
    },
    {
      title: "Action",
      dataIndex: "action",
      key: "action",
      render: (_: any, record: StockItem) => (
        <DeleteOutlined
          className="cursor-pointer"
          onClick={() => {
            removeHandler(record.key, record.pchallanNumber);
          }}
        />
      ),
    },
  ];

  return (
    <div id="main" className="h-full" ref={mainRef}>
      <Table
        size="small"
        dataSource={data}
        columns={columns}
        pagination={false}
        rowKey="taka"
        bordered
      />
    </div>
  );
};

export default StockInEditTable;