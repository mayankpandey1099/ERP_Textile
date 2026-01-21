import React from "react";
import { Modal } from "antd";
import { useAppDispatch } from "../../redux/hooks";
import "./../stockbatch/View/view.css";
import { postBillGenerateAsync } from "./finishMeterAction";

interface MeterValue {
  mtr: any;
  wt: any;
  finishMtr: any;
}

const BillGeneratedModal: React.FC<any> = ({
  filteredArray,
  isModalVisible,
  setIsModalVisible,
  unit
}: {
  filteredArray: any;
  isModalVisible: any;
  setIsModalVisible: any;
  unit: any
}) => {
  const dispatch = useAppDispatch();

  const resultArray: any[] = [];

  filteredArray.forEach((item: any) => {
    const finishMtrParts = item.finishMtr.split("+").filter((part:any) => part !== "");;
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

  return (
    <div>
      <Modal
        title="Finish Meter"
        visible={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
        }}
        onOk={() => {
          dispatch(postBillGenerateAsync(resultArray));
        }}
      >
        <div className="table-finish-data">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Taka No</th>
                <th>P Challan</th>
                <th>Meter</th>
                <th>Weight</th>
                <th>{unit?.toUpperCase() === "METER" ? "Finish Meter" : "Finish weight"}</th>
              </tr>
            </thead>
            <tbody>
              {filteredArray.map((item: any) => {
                return (
                  <tr key={item.takaNo}>
                    <th>{item.takaNo}</th>
                    <th>{item.pChallan}</th>
                    <th>{item.mtr}</th>
                    <th>{item.wt}</th>
                    <th>{item.finishMtr}</th>
                  </tr>
                );
              })}
            </tbody>
            <thead>
              <tr>
                <th>Total</th>
                <th>SH : {unit?.toUpperCase() === 'METER' ? (((totalMeter -
                  totalFinishMeter) /
                  totalMeter) *
                  100).toFixed(2)
                  : (((totalWeight -
                    totalFinishMeter) /
                    totalWeight) *
                    100).toFixed(2)} %</th>
                <th>{totalMeter.toFixed(2)}</th>
                <th>{totalWeight.toFixed(2)}</th>
                <th>{totalFinishMeter.toFixed(2)}</th>
              </tr>
            </thead>
          </table>
        </div>
      </Modal>
    </div>
  );
};

export default BillGeneratedModal;