import React, { useEffect, useState } from "react";
import { CloseCircleOutlined } from "@ant-design/icons";
import { getContrastColor } from "./StockInTable";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { autoValueFalse, setActiveLot } from "../slice";

const SequenceButton: React.FC<any> = ({
  No,
  color,
  lotNumberArray,
  setLotNumberArray,
  stockInTableValue,
  setStockInTableValue,
  setAutoSelectVale
}: {
  No: any;
  color: any;
  lotNumberArray: any;
  setLotNumberArray: any;
  stockInTableValue: any;
  setStockInTableValue: any;
  setAutoSelectVale:any;
}) => {
  const dispatch = useAppDispatch();

  console.log('colorrr', color)
  const { activeNumber } = useAppSelector((state: any) => state.stock);
  const [data, setData] = useState<any>([]);
// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
  const textColor = getContrastColor(color);

  const removeSequence = (number: any): void => {
    setAutoSelectVale(false)
    const filterData = lotNumberArray.filter(
      (item: any) => item.lotNo !== number
    );
    dispatch(setActiveLot(null));
    setLotNumberArray(filterData);
    const batchDataCopy = stockInTableValue.map((data: any) => {
      return data.map((item: any) => {
        if (item.lotNo === No) {
          return {
            ...item,
            lotNo: "",
            color: "",
          };
        }
        return item;
      });
    });
    dispatch(autoValueFalse());
    setStockInTableValue(batchDataCopy);
  };

  useEffect(() => {
    const selectedObjects = stockInTableValue.flatMap((array: any) =>
// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      array.filter((obj: any) => obj.lotNo === activeNumber)
    );
    setData(selectedObjects);
  }, [activeNumber, stockInTableValue]);
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
  const totalMeter = data?.reduce((acc: number, obj: any) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const MeterToAdd = parseFloat(obj.meter);
// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return isNaN(MeterToAdd) ? acc : acc + MeterToAdd;
  }, 0)?.toFixed(2) as any;
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
  const totalWeight = data?.reduce((acc: number, obj: any) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const MeterToAdd = parseFloat(obj.weight);
// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return isNaN(MeterToAdd) ? acc : acc + MeterToAdd;}, 0)?.toFixed(2) as any;

  return (
    <div>
      <div
        className={`Sequence-btn`}
        style={{ backgroundColor: color, height: activeNumber === No ? 60 : 40, width: activeNumber === No ? 200 : 90 }}
        onClick={() => {
          dispatch(setActiveLot(No));
        }}
      >
        <div className="Sequence-btn-title">
          <label style={{ color: textColor}}>{No}</label>
        </div>
        <CloseCircleOutlined
          className={`Sequence-btn-remove`}
          style={{ color: textColor}}
          onClick={(e) => {
            e.stopPropagation();
            removeSequence(No);
          }}
        />
        {activeNumber === No && (
          <div className={`Sequence-btn-total`} style={{ color: textColor}}>
            <label>MTR: {totalMeter}</label>
            <label>WT: {totalWeight}</label>
            <label>PCS: {data.length}</label>
          </div>
        )}
      </div>
    </div>
  );
};

export default SequenceButton;
