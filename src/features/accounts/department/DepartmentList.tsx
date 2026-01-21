import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { getDepartmentDataAsync } from "../slice"; 
import { Pagination, Spin } from "antd";
import "../../stockbatch/View/view.css";

const DepartmentList: React.FC = () => {
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const dispatch = useAppDispatch();
  const { departmentData, isLoading } = useAppSelector((state: any) => state.account);

  useEffect(() => {
    dispatch(getDepartmentDataAsync());
  }, [dispatch]);

  const paginatedData = departmentData?.slice((pageNo - 1) * pageSize, pageNo * pageSize) || [];

  const handlePageChange = (page: number, size: number) => {
    setPageNo(page);
    setPageSize(size);
  };

  useEffect(() => {
  }, [departmentData]);
  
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
                <th className="w-100px">Name</th>
                <th className="w-100px">Working Hours</th>
                <th className="w-100px">Description</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((item: any, index: number) => (
                  <tr key={index}>
                    <td>{index + 1 + (pageNo - 1) * pageSize}</td>
                    <td>{item.name}</td>
                    <td>{item.workingHours}</td>
                    <td>{item.description || "No Data"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="text-center py-5">
                    No data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {departmentData?.length > pageSize && (
            <Pagination
              current={pageNo}
              total={departmentData.length}
              pageSize={pageSize}
              pageSizeOptions={["10", "20", "30"]}
              onChange={handlePageChange}
              className="text-right m-30px"
            />
          )}
        </>
      )}
    </div>
  );
};

export default DepartmentList;
