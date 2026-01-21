import React, { useCallback, useEffect } from "react";
import { Input, Table } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { useAppDispatch } from "../../redux/hooks";
import { getStockVerifyFalseAction } from "./slice";
import { getStockVerifyAsync } from "./stockBatchAction";

interface StockItem {
  key: number;
  meter: string;
  serialNumber: number;
  weight: string;
  pchallanNumber: string;
}

interface MyObject {
  meter: any;
  weight: any;
}

interface StockTableProps {
  indexTable: number;
  indexForInteger: number;
  tablesData: any;
  formDataID: any;
  tableCount: any;
  focusRow: number;
  setFocusRow: any;
  pchallanIndex: number;
  setPchallanNumber: any;
  setpchallanIndex: any;
  pchallanNumber: any;
  onDataChange: (arg1: any, arg2: any) => void;
  showAnotherTable: any;
  setShowAnotherTable: any;
  handleDeleteTableData: (arg1: any, arg2: any) => void;
}

const StockTable: React.FC<StockTableProps> = ({
  indexTable,
  indexForInteger,
  tablesData,
  formDataID,
  tableCount,
  onDataChange,
  focusRow,
  setFocusRow,
  pchallanNumber,
  setPchallanNumber,
  setpchallanIndex,
  pchallanIndex,
  setShowAnotherTable,
  handleDeleteTableData,
}) => {
  const dispatch = useAppDispatch();

  const handleKeyDownChallan = useCallback((
    e: React.KeyboardEvent<HTMLInputElement>,
    _record: StockItem,
    index: any
  ): void => {
    if (e.key === "Enter" && index === indexTable) {
      const dataValue = {
        pChallan: pchallanNumber[index],
        id: formDataID.partyId,
      };
      setpchallanIndex(index);
      dispatch(getStockVerifyAsync(dataValue));
    }
  },[dispatch, setpchallanIndex, indexTable, pchallanNumber, formDataID.partyId]);

  const handleKeyDown = useCallback((
    e: React.KeyboardEvent<HTMLInputElement>,
    record: StockItem,
    index: number
  ): void => {
    if (
      e.key === "Enter" &&
      (e.target as HTMLInputElement).value !== "" &&
      parseFloat((e.target as HTMLInputElement).value) > 0 &&
      record.serialNumber === +tablesData[indexTable].length
    ) {
      dispatch(getStockVerifyFalseAction());
      onDataChange(indexTable, [
        ...tablesData[indexTable],
        {
          key: +tablesData[indexTable][+tablesData[indexTable].length - 1].key + 1,
          meter: "",
          serialNumber: +tablesData[indexTable].length + 1,
          weight: "",
          pchallanNumber: pchallanNumber[indexTable],
        },
      ]);
      setFocusRow(+tablesData[indexTable].length + 1);
      setShowAnotherTable(false);
      setpchallanIndex(index);
    } else if (
      e.key === "Enter" &&
      record.key !== +tablesData[indexTable].length
    ) {
      dispatch(getStockVerifyFalseAction());
      setFocusRow(+record.serialNumber + 1);
      setShowAnotherTable(false);
      setpchallanIndex(index);
    } else if (e.key === "Tab") {
      if (tablesData.length === tableCount) {
        dispatch(getStockVerifyFalseAction());
      }
    }
  },[dispatch, indexTable, tablesData, tableCount, pchallanNumber, onDataChange, setFocusRow, setShowAnotherTable, setpchallanIndex]);


  // useEffect(() => {
  //   if (focusRow === 500) {
  //     const input = document.getElementById(`${indexTable}-Pchallan`);
  //     if (input !== null) {
  //       input.focus();
  //     }
  //     setFocusRow(-1);
  //   } else if (focusRow !== -1) {
  //     if (formDataID.unit === "meter") {
  //       const input = document.getElementById(
  //         `meterInput_${pchallanIndex}_${focusRow}`
  //       );
  //       if (input !== null) {
  //         input.focus();
  //       }
  //       setFocusRow(-1);
  //     } else {
  //       const input = document.getElementById(
  //         `weightInput_${pchallanIndex}_${focusRow}`
  //       );
  //       if (input !== null) {
  //         input.focus();
  //       }
  //       setFocusRow(-1);
  //     }
  //   }
  // }, [focusRow]);

  useEffect(() => {
    if (focusRow === 500) {
      const input = document.getElementById(`${indexTable}-Pchallan`);
      if (input) {
        input.focus();
      }
    } else if (focusRow !== -1) {
      const inputId =
        formDataID.unit === "meter"
          ? `meterInput_${pchallanIndex}_${focusRow}`
          : `weightInput_${pchallanIndex}_${focusRow}`;
      const input = document.getElementById(inputId);
      if (input) {
        input.focus();
      }
    }
  }, [focusRow, pchallanIndex, formDataID.unit, indexTable]);


  const handleValueChange = (
    key: number,
    value: string,
    type: "weight" | "meter"
  ): void => {
    setShowAnotherTable(false);
    const numericValue = parseFloat(value);

    // Initialize calculate variable outside of the if-else scope for later use
    let calculate: string;

    if (type === "meter") {
      calculate = (
        (numericValue * formDataID.g_gsm * formDataID.g_width) /
        39.4 /
        1000
      ).toFixed(2);
    } else if (type === "weight") {
      calculate = (
        (numericValue * 39.4 * 1000) /
        (formDataID.g_gsm * formDataID.g_width)
      ).toFixed(2);
    }

    const updatedData = tablesData[indexTable].map((item: any) => {
      if (item.key === key) {
        return type === "meter"
          ? {
            ...item,
            meter: value,
            weight: value === "" ? "" : `${+calculate}`,
          }
          : {
            ...item,
            weight: value,
            meter: value === "" ? "" : `${+calculate}`,
          };
      }
      return item;
    });

    onDataChange(indexTable, updatedData);
  };

  const handleDelete = (key: number): void => {
    const newData = tablesData[indexTable].filter(
      (item: any) => item.key !== key
    );
    const updatedData = newData.map((item: any, index: number) => ({
      ...item,
      serialNumber: index + 1,
    }));
    onDataChange(indexTable, updatedData);
  };

  const handleDeleteTable = (): void => {
    handleDeleteTableData(indexForInteger, indexTable);
  };

  const columns = [
    {
      title: "No.",
      dataIndex: "serialNumber",
      key: "serialNumber",
      width: 70,
    },
    {
      title: "Meter",
      dataIndex: "meter",
      key: "meter",
      render: (_text: number, record: StockItem) => (
        <Input
          type="text"
          value={record.meter.toString()}
          className="w-60px !m-0 !p-0 !pl-1"
          disabled={formDataID.unit.toLowerCase() === "weight"}
          id={`meterInput_${indexTable}_${record.serialNumber}`}
          onChange={(e) => {
            const value = e.target.value;
            if (/^\d*\.?\d*$/.test(value)) {
              handleValueChange(record.key, value, "meter");
            }
          }}
          onKeyDown={(e) => {
            handleKeyDown(e, record, indexTable);
          }}
        />
      ),
    },
    {
      title: "Weight",
      dataIndex: "weight",
      key: "weight",
      render: (_text: number, record: StockItem) => (
        <Input
          type="text"
          value={record.weight.toString()}
          className="w-60px !m-0 !p-0 !pl-1"
          disabled={formDataID.unit.toLowerCase() === "meter"}
          id={`weightInput_${indexTable}_${record.serialNumber}`}
          onChange={(e) => {
            const value = e.target.value;
            if (/^\d*\.?\d*$/.test(value)) {
              handleValueChange(record.key, value, "weight");
            }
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
      render: (_: any, record: StockItem) => (
        <div className="text-center">
          <DeleteOutlined className="cursor-pointer"
          onClick={() => {
            handleDelete(record.key);
          }}
        />
        </div>
        
      ),
    },
  ];

  const totalMeter = tablesData[indexTable]
    ?.reduce((acc: number, obj: MyObject) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const meterToAdd = parseFloat(obj.meter);
      return isNaN(meterToAdd) ? acc : acc + meterToAdd;
    }, 0)
    ?.toFixed(2) as string;

  const totalWeight = tablesData[indexTable]
    ?.reduce((acc: number, obj: MyObject) => {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const weightToAdd = parseFloat(obj.weight);
      return isNaN(weightToAdd) ? acc : acc + weightToAdd;
    }, 0)
    ?.toFixed(2) as string;

  const totalLength = tablesData[indexTable]?.length;

  return (
    <div className="StockTable-inner-main">
      <div className="flex items-center w-full mb-2">
        <label className="mr-2 whitespace-nowrap">PChallan No.</label>
        <Input
          id={`${indexTable}-Pchallan`}
          className='rounded-lg px-1.5 py-0.5 border border-color3 w-[calc(100%-115px)]'
          value={pchallanNumber[indexTable]}
          onChange={(e) => {
            const value = e.target.value;
            const pChallanCopy = [...pchallanNumber];
            pChallanCopy[indexTable] = value;
            setPchallanNumber(pChallanCopy);
            setShowAnotherTable(true);
            onDataChange(indexTable, []);
          }}
          onKeyDown={(e) => {
            handleKeyDownChallan(
              e,
              {
                key: 0,
                meter: "",
                serialNumber: 0,
                weight: "",
                pchallanNumber: pchallanNumber[indexTable],
              },
              indexTable
            );
          }}
        />
        <DeleteOutlined className="!h-7 !w-7 ml-1 cursor-pointer rounded-lg flex items-center justify-center border border-color3" 
          onClick={() => {
            handleDeleteTable();
          }}
        />
      </div>
      <Table
        className="h-[calc(100vh-400px)] overflow-auto"
        size="small"
        dataSource={tablesData[indexTable]}
        columns={columns}
        pagination={false}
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
        <div className="flex flex-col">
        </div>
        <div className="flex flex-col">
        </div>
      </div>
    </div>
  );
};

export default StockTable;
