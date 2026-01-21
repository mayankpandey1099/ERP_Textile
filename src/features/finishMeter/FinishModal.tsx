import React, { useState } from "react";
import { Modal } from "antd";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { postFinishMtrAsync } from "./finishMeterAction";
import "./../stockbatch/View/view.css";

interface MeterValue {
  mtr: any;
  wt: any;
  finishMtr: any;
}

const FinishModal: React.FC<any> = ({
  filteredArray,
  fGsm,
  fWidth,
  isModalVisible,
  setIsModalVisible,
  unit
}: {
  fGsm: any;
  fWidth: any;
  filteredArray: any;
  isModalVisible: any;
  setIsModalVisible: any;
  unit: any
}) => {
  const dispatch = useAppDispatch();
  const { postsucess } = useAppSelector(
      (state: any) => state.finishMtr
    );
  const [isLoading, setIsLoading ] = useState(false);

  const resultArray: any[] = [];

  filteredArray.forEach((item: any) => {
    const finishMtrParts = item.finishMtr.split("+").filter((part:any) => part !== "");
    finishMtrParts.forEach((part: any, index: any) => {
      const newObj = {
        finishMtr: part,
        id: index !== 0 ? 0 : item.id,
        isExtra: index !== 0,
        lotNo: item.lotNo,
        mtr: index !== 0 ? 0 : item.mtr,
        pChallan: item.pChallan,
        sequenceId: item.id,
        takaNo: item.takaNo,
        wt: index !== 0 ? 0 : item.wt,
      };

      resultArray.push(newObj);
    });
  });

  let totalMeter = 0;
  filteredArray.forEach((obj: MeterValue) => {
    const value = +obj.mtr;
    if (!isNaN(value)) {
      totalMeter += value;
    }
  });

  let totalWeight = 0;
  filteredArray.forEach((obj: MeterValue) => {
    const value = +obj.wt;
    if (!isNaN(value)) {
      totalWeight += value;
    }
  });

  let totalFinishMeter = 0;
  filteredArray.forEach((item: any) => {
    const values = item.finishMtr.split('+').map(Number);
    totalFinishMeter += (+values.reduce((acc: any, curr: any) => +acc + +curr, 0));
  });

  const valueData = {
    f_gsm: +fGsm,
    f_width: +fWidth,
    batchData: resultArray
  }

  return (
    <div>
      <Modal
        title={
          <div className="text-2xl text-center py-2">
            Finish Meter
          </div>
        }
        visible={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
        }}
        onOk={() => {
          setIsLoading(true); 
          dispatch(postFinishMtrAsync(valueData)); 
          if(postsucess){
            setIsLoading(false);
          }
        }}
        okButtonProps={{
          className: "text-lg px-6 py-2",
        }}
        cancelButtonProps={{
          className: "text-lg px-6 py-2", 
        }}
        confirmLoading={isLoading} 
        className="!w-[40%] sm:!w-[80%] md:!w-[40%] lg:!w-[40%] xl:!w-[40%]"
      >
        <div className="overflow-auto max-h-[800px]">
          <table className="w-full text-center border-solid border-collapse">
            <thead>
              <tr>
                <th className="w-1/5 border-solid border-2 p-2">Taka No</th>
                <th className="w-1/5 border-solid border-2 p-2">P Challan</th>
                <th className="w-1/5 border-solid border-2 p-2">Meter</th>
                <th className="w-1/5 border-solid border-2 p-2">Weight</th>
                <th className="w-1/5 border-solid border-2 p-2">
                  {unit?.toUpperCase() === "METER" ? "Finish Meter" : "Finish weight"}
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredArray.map((item: any) => {
                return (
                  <tr key={item.takaNo}>
                    <td className="w-1/5 border-solid border-2 p-2">{item.takaNo}</td>
                    <td className="w-1/5 border-solid border-2 p-2">{item.pChallan}</td>
                    <td className="w-1/5 border-solid border-2 p-2">{item.mtr}</td>
                    <td className="w-1/5 border-solid border-2 p-2">{item.wt}</td>
                    <td className="w-1/5 border-solid border-2 p-2">{item.finishMtr}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div>
          <table className="w-full text-center">
            <thead>
              <tr>
                <td className="w-1/5 border-solid border-2 p-2">Total</td>
                <td className="w-1/5 border-solid border-2 p-2">
                  SH : {unit?.toUpperCase() === 'METER'
                    ? (((totalMeter - totalFinishMeter) / totalMeter) * 100).toFixed(2)
                    : (((totalWeight - totalFinishMeter) / totalWeight) * 100).toFixed(2)} %
                </td>
                <td className="w-1/5 border-solid border-2 p-2">{totalMeter.toFixed(2)}</td>
                <td className="w-1/5 border-solid border-2 p-2">{totalWeight.toFixed(2)}</td>
                <td className="w-1/5 border-solid border-2 p-2">{totalFinishMeter.toFixed(2)}</td>
              </tr>
            </thead>
          </table>
        </div>
      </Modal>
    </div>
  );
};

export default FinishModal;
