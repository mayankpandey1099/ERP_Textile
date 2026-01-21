import React, { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import "../../stockbatch/View/view.css";
import { Pagination, Spin } from "antd";
import { useReactToPrint } from "react-to-print";
import {resetLotReturnAction } from "../slice";
import { fetchLotReturnViewAsync, postLotReturnDataAsync } from "../LotReturnAction";
import FunctionPrint from "../FunctionPrint";

const ViewLotReturn: React.FC = () => {

  const componentRef = useRef<HTMLDivElement>(null);

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const dispatch = useAppDispatch();
  const { dataView, viewLoading, postData } = useAppSelector((state: any) => state.lotReturn);

  useEffect(() => {
    const data = { pageNo, perPage: pageSize };
    dispatch(fetchLotReturnViewAsync(data));
  }, []);

  const handlePageChange = (pageNumber: any, pageSize: any): void => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setPageNo(pageNumber);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setPageSize(pageSize);
    const data = { pageNo: pageNumber, perPage: pageSize };
    dispatch(fetchLotReturnViewAsync(data));
  };

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    if (Object.keys(postData).length !== 0) {
      handlePrint();
      dispatch(resetLotReturnAction());
    }
  }, [postData]);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
  });


  return (
    <>
      <div className="hidden">
        <FunctionPrint ref={componentRef} isPartyDiff={postData?.isPartyDiff} />
      </div>
      <div className="table-data rounded-md">
        <table className="custom-table overflow-hidden rounded-md">
          <thead>
            <tr>
              <th className="w-30px">S.No</th>
              <th className="w-200px">Party Name</th>
              <th className="w-150px">Quality Code</th>
              <th className="w-100px">Challan No</th>
              <th className="w-100px">Lot No</th>
              <th className="w-100px">P Challan</th>
              <th className="w-100px">Meter</th>
              <th className="w-100px">Weight</th>
              <th className="w-60px">Pcs</th>
            </tr>
          </thead>
          {viewLoading === true && (
            <tbody>
              <tr>
                <td className="text-center">
                  <Spin />
                </td>
                <td className="text-center">
                  <Spin />
                </td>
                <td className="text-center">
                  <Spin />
                </td>
                <td className="text-center">
                  <Spin />
                </td>
                <td className="text-center">
                  <Spin />
                </td>
                <td className="text-center">
                  <Spin />
                </td>
                <td className="text-center">
                  <Spin />
                </td>
                <td className="text-center">
                  <Spin />
                </td>
                <td className="text-center">
                  <Spin />
                </td>
              </tr>
            </tbody>
          )}
          {viewLoading === false && (
            <tbody>
              {dataView?.list?.map((item: any, index: any) => {
                // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                return (
                  <tr key={index}>
                    <td>{+index + 1 + (pageNo - 1) * pageSize}</td>
                    <td>{item.partyName}</td>
                    <td>{item.qualityCode}</td>
                    <td onClick={() => { dispatch(postLotReturnDataAsync(item.challanNo)) }} 
                      className="cursor-pointer underline text-primary font-semibold">{item.challanNo}</td>
                    <td>{item.lotNo}</td>
                    <td>{item.pChallan}</td>
                    <td>{item.mtr.toFixed(2)}</td>
                    <td>{item.wt.toFixed(2)}</td>
                    <td>{item.pcs}</td>
                  </tr>
                );
              })}
            </tbody>
          )}
        </table>
        <Pagination
          defaultCurrent={1}
          total={dataView.total}
          pageSize={pageSize}
          pageSizeOptions={["20", "50", "100"]}
          onChange={handlePageChange}
          className={`${viewLoading} ? 'hidden text-right m-30px' : 'block text-right m-30px' `}
        />
      </div>
    </>
  );
};

export default ViewLotReturn;
