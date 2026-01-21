import React, { useEffect, useState } from "react";
import { Button, Input, Table } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { useAppSelector } from "../../../redux/hooks";
import { toast } from "react-toastify";

interface StockTableProps {
  indexTable: number;
  tablesData: any;
  item: any;
  onDataChange: (arg1: any, arg2: any) => void;
}
interface StockItem {
  id: any;
  takaNo: number;
  mtr: any;
  serialNumber: number;
  wt: any;
  pchallanNumber: string;
  isFinishMtrSaved: number;
  isBillGenerate: number;
}

const EditTable: React.FC<StockTableProps> = ({
  indexTable,
  item,
  tablesData,
  onDataChange,
}) => {
  const { editStockData } = useAppSelector((state: any) => state.stock);
  const [focusRow, setFocusRow] = useState(-1);
  const handleMeterChange = (serialNumber: number, value: number): void => {
    const calculate = `${(
      (value * editStockData.g_gsm * editStockData.g_width) /
      39.4 /
      1000
    ).toFixed(2)}`;
    const updatedData = tablesData[indexTable].map((item: any) => {
      if (item.serialNumber === serialNumber) {
        return { ...item, mtr: value, wt: +calculate };
      }
      return item;
    });
    onDataChange(indexTable, updatedData);
  };

  const handleWeightChange = (serialNumber: number, value: number): void => {
    const calculate = `${(
      (value * 39.4 * 1000) /
      (editStockData.g_gsm * editStockData.g_width)
    ).toFixed(2)}`;
    const updatedData = tablesData[indexTable].map((item: any) => {
      if (item.serialNumber === serialNumber) {
        return { ...item, mtr: +calculate, wt: value };
      }
      return item;
    });
    onDataChange(indexTable, updatedData);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    record: StockItem,
    _index: number,
  ): void => {
    if (+tablesData[indexTable].length <= 47) {
      if (
        e.key === "Enter" &&
        (e.target as HTMLInputElement).value !== "" &&
        parseFloat((e.target as HTMLInputElement).value) > 0 &&
        record.serialNumber === +tablesData[indexTable].length
      ) {
        e.preventDefault();
        onDataChange(indexTable, [
          ...tablesData[indexTable],
          {
            id: 0,
            mtr: 0,
            wt: 0,
            pChallan: tablesData[indexTable][0].pChallan,
            lotNo: tablesData[indexTable][0].lotNo,
            takaNo: tablesData[indexTable].length + 1,
            serialNumber: tablesData[indexTable].length + 1,
          },
        ]);
        setFocusRow(+tablesData[indexTable].length + 1);
      } else if (
        e.key === "Enter" &&
        record.serialNumber !== +tablesData[indexTable].length
      ) {
        e.preventDefault();
        setFocusRow(+record.serialNumber + 1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
      }
    } else {
      toast.error("Total number of lots reached the max limit.", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  };

  useEffect(() => {
    if (focusRow !== -1) {
      const inputId =
        editStockData?.unit === "meter"
          ? `meterInput_${indexTable}_${focusRow}`
          : `weightInput_${indexTable}_${focusRow}`;
      
      setTimeout(() => {
        const input = document.getElementById(inputId) as HTMLInputElement | null;
        if (input) {
          input.focus();
        }
        setFocusRow(-1);
      }, 0);
    }
  }, [focusRow]);

  const handleDelete = (itemValue: any): void => {
    if (itemValue.isBillGenerate === 0 && itemValue.isFinishMtrSaved === 0 || itemValue.id === 0) {
      const newData = tablesData[indexTable].filter(
        (item: any) => item.serialNumber !== itemValue.serialNumber,
      );
      const updatedData = newData.map((item: any, index: number) => ({
        ...item,
        serialNumber: index + 1,
      }));
      onDataChange(indexTable, updatedData);
    } else {
      toast.error("Can't delete", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    }
  };

  const columns = [
    {
      title: "S No.",
      dataIndex: "serialNumber",
      key: "serialNumber",
      width: 70,
    },
    {
      title: "Meter",
      dataIndex: "mtr",
      key: "mtr",
      render: (_text: number, record: StockItem) => (
        <Input
          type="number"
          value={record.mtr}
          disabled={editStockData?.unit === "weight"}
          className="p-0 m-0 pl-1"
          id={`meterInput_${indexTable}_${record.serialNumber}`}
          onChange={(e) => {
            handleMeterChange(record.serialNumber, +e.target.value);
          }}
          onKeyDown={(e) => {
            handleKeyDown(e, record, indexTable);
          }}
        />
      ),
    },
    {
      title: "Weight",
      dataIndex: "wt",
      key: "wt",
      render: (_text: number, record: StockItem) => (
        <Input
          type="number"
          value={record.wt}
          disabled={editStockData?.unit === "meter"}
          className="p-0 m-0 pl-1"
          id={`weightInput_${indexTable}_${record.serialNumber}`}
          onChange={(e) => {
            handleWeightChange(record.serialNumber, +e.target.value);
          }}
          onKeyDown={(e) => {
            handleKeyDown(e, record, indexTable);
          }}
        />
      ),
    },
    {
      title: "Action",
      dataIndex: "action",
      key: "action",
      width: 70,
      render: (_: any, record: StockItem) => {
        const isDisabled = record.isBillGenerate === 1 && record.isFinishMtrSaved === 1;
        return (
          <div className="text-center">
            <Button
              type="text"
              icon={<DeleteOutlined />}
              onClick={() => {
                handleDelete(record);
              }}
              disabled={isDisabled}
            />
          </div>
        );
      },
    },
  ];

  const totalMeter = tablesData[indexTable]
    ?.reduce((acc: number, obj: any) => {
      const meterToAdd = parseFloat(obj.mtr);
      return isNaN(meterToAdd) ? acc : acc + meterToAdd;
    }, 0)
    ?.toFixed(2) as string;

  const totalWeight = tablesData[indexTable]
    ?.reduce((acc: number, obj: any) => {
      const weightToAdd = parseFloat(obj.wt);
      return isNaN(weightToAdd) ? acc : acc + weightToAdd;
    }, 0)
    ?.toFixed(2) as string;

  const totalLength = tablesData[indexTable]?.length;

  return (
    <div className="StockTable-inner-main">
      <div className="flex items-center w-full mb-2 gap-2">
        <div className="flex items-center w-1/2 gap-2">
          <label className="whitespace-nowrap">PChNo.</label>
          <Input
            id={`${indexTable}-pChallan`}
            value={item[0].pChallan}
            disabled
            className="p-0 m-0 pl-2"
          />
        </div>
        <div className="flex items-center w-1/2 gap-2">
          <label className="whitespace-nowrap">LotNo</label>
          <Input
            id={`${indexTable}-lotNo`}
            value={item[0].lotNo}
            disabled
            className="p-0 m-0 pl-2"
          />
        </div>
      </div>
      <Table
        size="small"
        dataSource={item}
        columns={columns}
        pagination={false}
        sticky
        className="h-[calc(100vh-460px)] overflow-auto custom-table"
        rowKey={(record: any) => record.serialNumber}
      />
      <div className="lotTotal border-solid border-3 border-b-0 border-l-0 border-r-0 mt-1 border-gray-500">
        <div className="flex flex-col">
          <label><strong>{totalLength}</strong></label>
        </div>
        <div className="flex flex-col">
          <label><strong>{totalMeter}</strong></label>
        </div>
        <div className="flex flex-col">
          <label><strong>{totalWeight}</strong></label>
        </div>
        <div className="flex flex-col"></div>
        <div className="flex flex-col"></div>
      </div>
    </div>
  );
};

export default EditTable;