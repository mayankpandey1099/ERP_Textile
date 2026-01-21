import React, { useEffect, useRef, useState } from "react";
import ChallanForm from "./ChallanForm";
import { Button } from "antd";
import StockTable from "./StockTable";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { useReactToPrint } from "react-to-print";
import {
  getStockDivideValueAction,
  getStockInTableData,
  getStockPrintValueAction,
} from "./slice";
import { getStockPrintAsync } from "./stockBatchAction";
import FunctionalComponentToPrint from "./StockInward/ComponentToPrint";
import { useNavigate } from "react-router-dom";
import {
  MASTER_NAME,
  STOCK_BATCH_DATA_TRANSFER,
} from "../../constants/constants";
import { toast } from "react-toastify";

const AddStockBatch: React.FC = () => {
  const [tables, setTables] = useState<number[]>([]);
  const [tablesData, setTablesData] = useState<any[]>([]);
  const [headercolor, setheadercolor] = useState<string[]>([]);
  const [pchallanNumber, setPchallanNumber] = useState([]);
  const [pchallanIndex, setpchallanIndex] = useState(0);
  const [showAnotherTable, setShowAnotherTable] = useState(false);
  const [focusRow, setFocusRow] = useState(-1);

  const [formData, setFormData] = useState({ unit: "" });
  const [masterName, setMasterName] = useState("");
  const { verifyData } = useAppSelector((state: any) => state.stock);

  const tableContainerRef = useRef<HTMLDivElement>(null);

  const valueMoreThan48 = tablesData.some(function (array) {
    return array.length > 48;
  });

  const emptyArrayInArray = tablesData.some(
    (subarray) => subarray.length === 0
  );

  let isZeroPresent = false;
  for (const subArray of tablesData) {
    if (subArray[0]?.meter === 0) {
      isZeroPresent = true;
      break;
    }
  }

  function hasDuplicateItems(array: any): boolean {
    if (array.length > 1) {
      for (let i = 0; i < array.length - 1; i++) {
        for (let j = i + 1; j < array.length; j++) {
          if (array[i] === array[j]) {
            toast.error("pChallan already in table!", {
              position: "top-right",
              autoClose: 1500,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: "light",
            });
            return true;
          }
        }
      }
      return false;
    } else {
      return false;
    }
  }

  useEffect(() => {
    const pChallanAlready = hasDuplicateItems(pchallanNumber);
    if (
      verifyData !== null &&
      verifyData !== undefined &&
      verifyData !== false &&
      pchallanIndex < tablesData.length + 100 &&
      !pChallanAlready
    ) {
      const currentTableData = tablesData[pchallanIndex];
      const update = [
        ...(Array.isArray(currentTableData) ? currentTableData : []),
        {
          key: +tablesData[pchallanIndex]?.length + 1,
          meter: "",
          serialNumber: +tablesData[pchallanIndex]?.length + 1,
          weight: "",
          pchallanNumber: pchallanNumber[pchallanIndex],
        },
      ];
      handleDataChange(pchallanIndex, update);
      setFocusRow(+tablesData[pchallanIndex]?.length + 1);
    }
  }, [verifyData]);

  const componentRef = useRef<HTMLDivElement>(null);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { dataPrint } = useAppSelector((state: any) => state.stock);

  const modifiedArrays = tablesData.map((innerArray) =>
    innerArray
      .filter((obj: any) => obj.meter !== "" || obj.weight !== "")
      .map((obj: any, index: number) => ({
        ...obj,
        key: index + 1,
        serialNumber: index + 1,
      }))
  );

  const arrayOfObjects = modifiedArrays.flat().map((item: any) => ({
    pChallan: item.pchallanNumber,
    mtr: item.meter,
    wt: item.weight,
    takaNo: item.serialNumber,
  }));

  const addTable = (): void => {
    const newTableId = tables.length + 1;
    setTables([...tables, newTableId]);
    setShowAnotherTable(true);
    setFocusRow(500);
    const modifiedArrays = tablesData.map((innerArray) =>
      innerArray
        .filter((obj: any) => obj.meter !== "" || obj.weight !== "")
        .map((obj: any, index: number) => ({
          ...obj,
          key: index + 1,
          serialNumber: index + 1,
        }))
    );
    setTablesData(modifiedArrays);
  };

  useEffect(() => {
    if (
      tableContainerRef.current !== null &&
      tableContainerRef.current !== undefined
    ) {
      tableContainerRef.current.scrollLeft =
        tableContainerRef.current.scrollWidth;
    }
    if (tables.length === tablesData.length) {
      setShowAnotherTable(false);
    }
  }, [tables]);

  const handleDataChange = (index: number, newData: any): void => {
    const updatedTablesData = [...tablesData];
    updatedTablesData[index] = newData;
    setTablesData(updatedTablesData);
  };

  const handleDeleteTable = (
    indexForInteger: number,
    indexTableDataValue: number
  ): void => {
    const newData = tables.filter((item) => item !== indexForInteger);
    const newDataTable = tablesData.filter(
      (_item, index) => index !== indexTableDataValue
    );
    const pChallanArray = pchallanNumber.filter(
      (_item, index) => index !== indexTableDataValue
    );
    setTablesData(newDataTable);
    setTables(newData);
    setPchallanNumber(pChallanArray);
  };

  const handlerDivide = (): void => {
    const modifiedArrays = tablesData.map((innerArray) =>
      innerArray
        .filter((obj: any) => obj.meter !== "" || obj.weight !== "")
        .map((obj: any, index: number) => ({
          ...obj,
          key: index + 1,
          serialNumber: index + 1,
        }))
    );
    const data = { ...formData, batchDataList: modifiedArrays };
    localStorage.setItem(STOCK_BATCH_DATA_TRANSFER, JSON.stringify(data));
    localStorage.setItem(MASTER_NAME, masterName);
    navigate("/stock-in");
    dispatch(getStockInTableData(data));
  };

  const handlerSaveAndPrint = (): void => {
    const filterArray = arrayOfObjects.filter(
      (obj: any) => obj.mtr !== "" || obj.wt !== ""
    );
    const data = { ...formData, batchDataList: filterArray };
    dispatch(getStockPrintAsync(data as any));
  };

  useEffect(() => {
    dispatch(getStockPrintValueAction());
    dispatch(getStockDivideValueAction());
  }, []);

  useEffect(() => {
    if (
      dataPrint !== undefined &&
      dataPrint !== null &&
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      Object.keys(dataPrint).length !== 0
    ) {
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
      setTablesData([]);
      setTables([]);
      setPchallanNumber([]);
      dispatch(getStockDivideValueAction());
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
      <ChallanForm
        addTable={addTable}
        setFormData={setFormData}
        setMasterName={setMasterName}
        tableData={tablesData}
        tableCount={tables.length}
      />
      <div
        className="mt-[20px] gap-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 xl:grid-cols-5"
        ref={tableContainerRef}
      >
        {tables.map((tableData, index) => (
          <div key={tableData} className="rounded-lg p-2 border border-color3"
          >
            <StockTable
              key={tableData}
              indexForInteger={tableData}
              indexTable={index}
              tablesData={tablesData}
              formDataID={formData}
              tableCount={tables.length}
              onDataChange={handleDataChange}
              showAnotherTable={showAnotherTable}
              pchallanNumber={pchallanNumber}
              focusRow={focusRow}
              pchallanIndex={pchallanIndex}
              setFocusRow={setFocusRow}
              setPchallanNumber={setPchallanNumber}
              setpchallanIndex={setpchallanIndex}
              setShowAnotherTable={setShowAnotherTable}
              handleDeleteTableData={handleDeleteTable}
            />
          </div>
        ))}
        {tables.length > 0 && (
          <div className="h-fit">
            <Button
              htmlType="submit"
              type="primary"
              onClick={addTable}
              disabled={
                isZeroPresent ||
                tables.length === tablesData.length + 1 ||
                tablesData.length === 0 ||
                showAnotherTable ||
                emptyArrayInArray
              }
            >
              Add
            </Button>
          </div>

        )}
      </div>
      {arrayOfObjects.length > 0 && (
        <div className="Button-container">
          <Button type="primary"
            onClick={handlerDivide}
            disabled={isZeroPresent || showAnotherTable || emptyArrayInArray}
          >
            Divide
          </Button>
          <Button
            className="btn auto-btn"
            onClick={handlerSaveAndPrint}
            disabled={
              valueMoreThan48 ||
              isZeroPresent ||
              showAnotherTable ||
              emptyArrayInArray
            }
          >
            Save & Print
          </Button>
          <Button className="btn">Cancel</Button>
        </div>
      )}
    </>
  );
};

export default AddStockBatch;
