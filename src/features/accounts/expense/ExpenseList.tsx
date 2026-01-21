import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { getExpenseDataAsync } from "../slice"; 
import "../../stockbatch/View/view.css";
import { Pagination, Spin } from "antd";

const ExpenseList: React.FC = () => {
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const dispatch = useAppDispatch();
  const { expenseData, isLoading } = useAppSelector((state: any) => state.account);

  useEffect(() => {
    dispatch(getExpenseDataAsync({ pageNo, perPage: pageSize }));
  }, [dispatch, pageNo, pageSize]);

  const handlePageChange = (page: number, size: number) => {
    setPageNo(page);
    setPageSize(size);
  };

  useEffect(()=>{
  }, [expenseData]);
  
  return (
    <div className="table-data rounded-md">
      {isLoading ? (
        <div className="text-center py-10">
          <Spin size="large" />
        </div>
      ) : (
        <>
          <table className="custom-table overflow-hidden rounded-md">
            <thead>
              <tr>
                <th className="w-30px">S.No</th>
                <th className="w-100px">Date</th>
                <th className="w-250px">Department Name</th>
                <th className="w-300px">Description</th>
                <th className="w-100px">Bill</th>
                <th className="w-100px">Amount</th>
                <th className="w-100px">Billed Date</th>
              </tr>
            </thead>
            <tbody>
              {expenseData?.list?.length > 0 ? (
                expenseData.list.map((item: any, index: number) => {
                  const dateObject = new Date(item.date);
                  const dateObject1 = new Date(item.createdDate);
                  const formattedDate = dateObject.toLocaleDateString("en-GB");
                  const formattedCreatedDate = dateObject1.toLocaleDateString("en-GB");
                  return (
                    <tr key={index}>
                      <td>{index + 1 + (pageNo - 1) * pageSize}</td>
                      <td>{formattedDate}</td>
                      <td>{item.departmentName}</td>
                      <td>{item.description || "N/A"}</td>
                      <td>{item.bill || "No Data"}</td>
                      <td>{item.amount}</td>
                      <td>{formattedCreatedDate}</td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-5">
                    No data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {expenseData?.list?.length > 0 && (
            <Pagination
              current={pageNo}
              total={expenseData.list.total}
              pageSize={pageSize}
              pageSizeOptions={["20", "50", "100"]}
              onChange={handlePageChange}
              className="text-right m-30px"
            />
          )}
        </>
      )}
    </div>
  );
};

export default ExpenseList;
