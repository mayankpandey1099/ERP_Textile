import React, { useEffect, useRef, useState } from "react";
import { Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import {
  autoValueFalse,
  autoValueTrue,
  getStockDivideValueAction,
  getStockVerifyFalseAction,
  setActiveLot,
} from "../slice";
import { getLotNumberDataAsync, getStockDivideAsync } from "../stockBatchAction";
import "./StockIn.css";
import { toast } from "react-toastify";
import StockInTable from "./StockInTable";
import SequenceButton from "./SequenceButton";
import { useReactToPrint } from "react-to-print";
import StockInEditTable from "./StockInEditTable";
import FunctionalComponentToPrint from "./ComponentToPrint";
import {
  MASTER_NAME,
  STOCK_BATCH_DATA_TRANSFER,
} from "../../../constants/constants";
import { useNavigate } from "react-router-dom";

interface YourObjectType {
  key: number;
  meter: number;
  serialNumber: number;
  weight: number;
  pchallanNumber: string;
  color?: string;
  lotNo: string;
}

interface LotNumberData {
  color: string;
  lotNo: string;
}

interface ItemWithTaka extends YourObjectType {
  taka: number;
}
type LotNumbers = Record<string, number>;

const StockIn: React.FC = () => {
  const dispatch = useAppDispatch();
  const componentRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const storedDataString = localStorage.getItem(STOCK_BATCH_DATA_TRANSFER);
  const masterName = localStorage.getItem(MASTER_NAME);

  let storedData: any = null;
  if (storedDataString !== null) {
    storedData = JSON.parse(storedDataString);
  } else {
    console.error("Item not found in local storage");
  }
  const { dataPrint, lotNo, activeNumber, autoValue } = useAppSelector(
    (state: any) => state.stock
  );

  const newArray: YourObjectType[][] = storedData?.batchDataList?.map(
    (innerArray: any) =>
      innerArray.map((obj: any) => ({ ...obj, color: "", lotNo: "", taka: "" }))
  );

  const [stockInTableValue, setStockInTableValue] = useState(newArray);
  const [allSelectedRows, setAllSelectedRows] = useState<number[]>([]);
  const [lotNumberArray, setLotNumberArray] = useState<number[]>([]);
  const [headercolor, setheadercolor] = useState<string[]>([]);

  const [autoSelectVale, setAutoSelectVale] = useState(false);

  const lotNoCountMap = new Map();
  for (const array of stockInTableValue) {
    for (const item of array) {
      const lotNo: string = item.lotNo;
      if (lotNo.trim() !== "") {
        const currentCount: number = lotNoCountMap.get(lotNo) ?? 0;
        lotNoCountMap.set(lotNo, currentCount + 1);
      }
    }
  }
  let maxCount = 0;
  lotNoCountMap.forEach((count) => {
    if (count > maxCount) {
      maxCount = count;
    }
  });

  const totalCountWithLotNo = stockInTableValue.flat().filter(obj => obj.lotNo !== '').length;

  useEffect(() => {
    dispatch(getStockDivideValueAction());
  }, []);

  useEffect(() => {
    if (autoValue !== false) {
      const resultArray = stockInTableValue.map(
        (innerArray: any, index: any) => {
          const lotNumberArrayData = lotNumberArray[index] as
            | LotNumberData
            | number;
          if (
            typeof lotNumberArrayData === "object" &&
            lotNumberArrayData !== null
          ) {
            return innerArray.map((obj: any) => {
              return { ...obj, ...lotNumberArrayData, taka: obj.serialNumber };
            });
          } else {
            return innerArray;
          }
        }
      );
      setStockInTableValue(resultArray);
    }
  }, [lotNumberArray]);

  useEffect(() => {
    if (lotNo !== null && lotNo !== undefined) {
      const color = generateRandomColor();
      dispatch(setActiveLot(lotNo));
      setLotNumberArray((pre: any) => {
        return [...pre, { color, lotNo }];
      });
    }
  }, [lotNo]);

  const arrayOfObjects = allSelectedRows.flat().map((item: any) => ({
    key: item?.key,
    pChallan: item?.pchallanNumber,
    mtr: item?.meter,
    wt: item?.weight,
    takaNo: item?.serialNumber,
  }));

  const handleSelectedRowChange = (index: any, selectedRowKeys: any): void => {
    const newSelectedRows = [...allSelectedRows];
    newSelectedRows[index] = selectedRowKeys;
    setAllSelectedRows(newSelectedRows);
  };

  const handlerSubmitPlus = (): void => {
    dispatch(autoValueFalse());
    dispatch(getLotNumberDataAsync());
  };

  const generateRandomColor = (): string => {
    const letters = "0123456789ABCDEF";
    let color = "";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return `#${color}`;
  };

  const autoGenerateSequence = (): void => {
    setAutoSelectVale(true);
    for (let i = 0; i < stockInTableValue.length; i++) {
      dispatch(getLotNumberDataAsync());
      dispatch(autoValueTrue());
    }
  };

  const transferData = (): void => {
    if (arrayOfObjects.length === 0) {
      toast.error("Please select atleast one data", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    } else if (activeNumber === null) {
      toast.error("Please select Lot", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    } else {
      setAutoSelectVale(false);
      let batchDataValue: any[] = stockInTableValue;
      arrayOfObjects.map((select: any) => {
        batchDataValue = batchDataValue.map((data: any) => {
          return data.map((item: any) => {
            if (
              item.lotNo === "" &&
              item.key === select.key &&
              item.pchallanNumber === select.pChallan
            ) {
              let color = "";
              lotNumberArray.map((data: any) => {
                if (data.lotNo === activeNumber) {
                  color = data.color;
                }
                return color;
              });
              return {
                ...item,
                color,
                lotNo: activeNumber,
              };
            }
            return item;
          });
        });
        return batchDataValue;
      });

      const lotNumbers: LotNumbers = {};
      const dataAddTakaNumber = batchDataValue.map((subArray: any) =>
        subArray.map((obj: any) => {
          if (
            lotNumbers[obj.lotNo] === undefined ||
            lotNumbers[obj.lotNo] === null ||
            isNaN(lotNumbers[obj.lotNo])
          ) {
            lotNumbers[obj.lotNo] = 1;
          } else {
            lotNumbers[obj.lotNo]++;
          }

          const itemWithTaka: ItemWithTaka = {
            ...obj,
            taka: lotNumbers[obj.lotNo],
          };
          return itemWithTaka;
        })
      );
      setStockInTableValue(dataAddTakaNumber);
    }
  };

  const handlerSaveAndPrint = (): void => {
    const arrayOfObjectValue = stockInTableValue.flat().map((item: any) => ({
      pChallan: item?.pchallanNumber,
      mtr: item?.meter,
      wt: item?.weight,
      takaNo: item?.taka !== "" ? item?.taka : item?.serialNumber,
      lotNo: item?.lotNo,
    }));

    const value = { ...storedData, batchDataList: arrayOfObjectValue };

    if (autoSelectVale) {
      dispatch(getStockDivideAsync(value));
      dispatch(getStockVerifyFalseAction())
    } else if (
      totalCountWithLotNo === arrayOfObjectValue.length &&
      lotNumberArray.length > 0
    ) {
      dispatch(getStockDivideAsync(value));
      dispatch(getStockVerifyFalseAction())
    } else {
      toast.error("Please select all data", {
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
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    if (dataPrint !== undefined && dataPrint !== null && Object.keys(dataPrint).length !== 0) {
      if (masterName === "GDM-D") {
        setheadercolor(["rgb(255,252,243)", "rgb(255, 242, 204)"]);
      } else if (masterName === "KETUL") {
        setheadercolor(["rgb(243,252,255)", "rgb(224, 247, 255)"]);
      } else if (masterName === "GDM-R") {
        setheadercolor(["rgb(255,243,249)", "rgb(255, 224, 240)"]);
      } else {
        setheadercolor(["rgb(245,255,243)", "rgb(230, 255, 224)"]);
      }
      handlePrint();
      localStorage.removeItem(STOCK_BATCH_DATA_TRANSFER);
      localStorage.removeItem(MASTER_NAME);
      navigate("/stock-batch/add");
    }
  }, [dataPrint]);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
  });

  return (
    <>
      <div className="hidden">
        <FunctionalComponentToPrint
          ref={componentRef}
          headercolor={headercolor}
        />
      </div>
      <div className='h-full bg-white p-2 m-5 rounded-lg'>
        <div className='flex p-2 h-[80vh]'>
          <div className='max-w-[60%] w-full overflow-x-auto border border-solid'>
            <div className="flex flex-row space-x-4 p-4 ">
              {stockInTableValue.map((item: any, index: number) => (
                  <div className="flex flex-col border border-gray-300 rounded-md p-2"
                    key={`pChallan-${index}`}
                  >
                    <div className="font-bold text-[16px]">
                      <label>pChallan Ref:</label>{" "}
                      <label className="text-red-500">
                        {item[0].pchallanNumber}
                      </label>
                    </div>
                    <StockInTable
                      key={`stockTable-${index}`}
                      data={item}
                      index={index}
                      onSelectedRowChange={handleSelectedRowChange}
                    />
                  </div>
              ))}
            </div>
          </div>
          <div className="max-w-[40%] w-full">
            <div className="pl-2 flex flex-col h-full gap-2">
              <div className='w-full'>
                <div className="flex flex-col h-full">
                  <div className="flex justify-between mb-1">
                    <div className="flex space-x-2 ">
                      <Button onClick={transferData} type="primary">Transfer</Button>
                      <Button type="primary"
                        disabled={lotNumberArray.length !== 0}
                        onClick={() => {
                          autoGenerateSequence();
                        }}
                      >
                        Auto
                      </Button>
                    </div>
                    <div>
                      <Button onClick={handlerSaveAndPrint} disabled={maxCount > 48} type="primary">
                        Save & Print
                      </Button>
                    </div>
                  </div>

                  <div className='rounded-lg flex flex-wrap items-start p-2 gap-2.5 border border-solid border-gray-400 h-[150px] overflow-y-auto'>
                    {lotNumberArray.length !== 0 &&
                      lotNumberArray.map((item: any, index: number) => (
                        <SequenceButton
                          key={`SequenceBtn-${index}`}
                          No={item.lotNo}
                          color={item.color}
                          lotNumberArray={lotNumberArray}
                          setLotNumberArray={setLotNumberArray}
                          stockInTableValue={stockInTableValue}
                          setStockInTableValue={setStockInTableValue}
                          setAutoSelectVale={setAutoSelectVale}
                        />
                      ))}
                    <Button
                      shape="circle"
                      onClick={handlerSubmitPlus}
                      size="small"
                      className="mt-1"
                    >
                      <PlusOutlined />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="w-full flex-1 min-h-[200px] overflow-auto">
                {activeNumber !== null && (
                  <StockInEditTable
                    activeNumber={activeNumber}
                    stockInTableValue={stockInTableValue}
                    setStockInTableValue={setStockInTableValue}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StockIn;
