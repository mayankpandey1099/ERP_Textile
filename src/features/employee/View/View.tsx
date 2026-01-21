import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { employeeFunctionViewAsync } from "../EmployeeAction";
import { SearchOutlined, CloseOutlined } from "@ant-design/icons";
import "../../stockbatch/View/view.css";
import { Input, Pagination, Spin } from "antd";

const ViewEmployee: React.FC = () => {
  const [isSearchOpenEmployeeId, setIsSearchOpenEmployeeId] = useState(true);
  const [isSearchOpenDepartmentId, setIsSearchOpenDepartmentId] =
    useState(true);

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [allField, setAllField] = useState({});

  const [empId, setempId] = useState("");
  const [departmentName, setdepartmentName] = useState("");

  const dispatch = useAppDispatch();
  const { dataView, viewLoading } = useAppSelector((state: any) => state.employee);

  useEffect(() => {
    const data = { ...allField, pageNo, perPage: pageSize };
    dispatch(employeeFunctionViewAsync(data));
  }, [allField]);

  const handlePageChange = (pageNumber: any, pageSize: any): void => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setPageNo(pageNumber);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setPageSize(pageSize);
    const data = { ...allField, pageNo: pageNumber, perPage: pageSize };
    dispatch(employeeFunctionViewAsync(data));
  };

  const handleKeyPress = (e: any): void => {
    if (e.key === "Enter") {
      if (empId.length > 2) {
        setAllField((pre) => {
          return { ...pre, empId };
        });
      }
      if (departmentName.length > 2) {
        setAllField((pre) => {
          return { ...pre, departmentName };
        });
      }
    }
  };

  return (
    <div className="table-data rounded-md">
      <table className="custom-table overflow-hidden rounded-md">
        <thead>
          <tr>
            <th className="w-30px" >S.No</th>
            <th className="w-150px">F Name</th>
            <th className="w-150px">M Name</th>
            <th className="w-150px">L Name</th>
            <th className="w-150px">
              {isSearchOpenEmployeeId ? (
                <div className="flex items-center justify-between">
                  <span>Employee Id</span>
                  <span
                    onClick={() => {
                      setIsSearchOpenEmployeeId(false);
                    }}
                  >
                    <SearchOutlined className="ml-2" />
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <Input
                    type="text"
                    placeholder="Search..."
                    onPressEnter={handleKeyPress}
                    onChange={(e) => {
                      setempId(e.target.value);
                    }}
                    className="w-full p-5px box-border"
                  />
                  <span
                    onClick={() => {
                      setIsSearchOpenEmployeeId(true);
                      setempId("");
                      if (empId.length > 2) {
                        setAllField((pre) => {
                          return { ...pre, empId: "" };
                        });
                      }
                    }}
                  >
                    <CloseOutlined className="ml-2" />
                  </span>
                </div>
              )}
            </th>
            <th className="w-150px">
              {isSearchOpenDepartmentId ? (
                <div className="flex items-center justify-between">
                  <span>Department</span>
                  <span
                    onClick={() => {
                      setIsSearchOpenDepartmentId(false);
                    }}
                  >
                    <SearchOutlined className="ml-2" />
                  </span>
                </div>
              ) : (
                <div
                className="flex items-center justify-between">
                  <Input
                    type="text"
                    placeholder="Search..."
                    onPressEnter={handleKeyPress}
                    onChange={(e) => {
                      setdepartmentName(e.target.value);
                    }}
                    className="w-full p-5px box-border"
                  />
                  <span
                    onClick={() => {
                      setIsSearchOpenDepartmentId(true);
                      setdepartmentName("");
                      if (departmentName.length > 2) {
                        setAllField((pre) => {
                          return { ...pre, departmentName: "" };
                        });
                      }
                    }}
                  >
                    <CloseOutlined className="ml-2" />
                  </span>
                </div>
              )}
            </th>
            <th className="w-150px">Designation</th>
            <th className="w-150px">Sub Department</th>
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
                  <td>{item.firstName}</td>
                  <td>{item.middleName}</td>
                  <td>{item.lastName}</td>
                  <td>{item.empId}</td>
                  <td>{item.departmentName}</td>
                  <td>{item.designationName}</td>
                  <td>{item.subDepartmentName}</td>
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
        className={`${viewLoading ? "hidden" : "block"} text-right m-30px`}
      />
    </div>
  );
};

export default ViewEmployee;
