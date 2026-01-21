import React, { useEffect, useState } from "react";
import { SearchOutlined, CloseOutlined } from "@ant-design/icons";
import { Input, Pagination, Spin } from "antd";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { postViewPaymentAsync } from "../dashboard/dasboardAction";

const Payment: React.FC = () => {
  const [isSearchOpenParty, setIsSearchOpenParty] = useState(true);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [allField, setAllField] = useState({});

  const [partyName, setPartyName] = useState("");

  const dispatch = useAppDispatch();
  const { tableDataView, tableDataViewLoading } = useAppSelector((state: any) => state.dashboard);

  useEffect(() => {
    const data = { ...allField, pageNo, perPage: pageSize };
    dispatch(postViewPaymentAsync(data));
  }, [allField]);

  const handlePageChange = (pageNumber: any, pageSize: any): void => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setPageNo(pageNumber);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setPageSize(pageSize);
    const data = { ...allField, pageNo: pageNumber, perPage: pageSize };
    dispatch(postViewPaymentAsync(data));
  };

  const handleKeyPress = (e: any): void => {
    if (e.key === "Enter") {
      if (partyName.length > 2) {
        setAllField((pre) => {
          return { ...pre, partyName };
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
            <th className="w-80px" >Date</th>
            <th className="w-150px">
              {isSearchOpenParty ? (
                <div className="flex items-center justify-between">
                  <span>Party Name</span>
                  <span
                    onClick={() => {
                      setIsSearchOpenParty(false);
                    }}
                  >
                    <SearchOutlined className="ml-[8px]" />
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <Input
                    type="text"
                    placeholder="Search..."
                    onPressEnter={handleKeyPress}
                    onChange={(e) => {
                      setPartyName(e.target.value);
                    }} 
                    className="w-full p-[5px] box-border"/>
                  <span
                    onClick={() => {
                      setIsSearchOpenParty(true);
                      setPartyName("");
                      if (partyName.length > 2) {
                        setAllField((pre) => {
                          return { ...pre, partyName: "" };
                        });
                      }
                    }}
                  >
                    <CloseOutlined className="ml-2" />
                  </span>
                </div>
              )}
            </th>
            <th className="w-80px" >Bill Amt.</th>
            <th className="w-100px">Amount Paid</th>
            <th className="w-50px" >TDS Amt.</th>
            <th className="w-50px" >TDS %</th>
            <th className="w-50px" >CD Amt.</th>
            <th className="w-50px" >CD %</th>
            <th className="w-50px" >RD Amt.</th>
            <th className="w-50px" >RD %</th>
            <th className="w-50px" >Other Amt.</th>
            <th className="w-50px" >Other %</th>
            <th className="w-50px" >Round Off</th>

          </tr>
        </thead>
        {tableDataViewLoading === true && (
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
        {tableDataViewLoading === false && (
          <tbody>
            {tableDataView?.map((item: any, index: any) => {
              // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
              const date = new Date(item.createdDate);
              const year = date.getFullYear();
              const month = String(date.getMonth() + 1).padStart(2, "0");
              const day = String(date.getDate()).padStart(2, "0");
              const formattedDate =  day + "-" + month + "-" + year;
              return (
                <tr key={index}>
                  <td>{+index + 1 + (pageNo - 1) * pageSize}</td>
                  <td>{formattedDate}</td>
                  <td>{item.partyName}</td>
                  <td>{item.billAmt}</td>
                  <td>{item.billPaid}</td>
                  <td>{item.tdsAmt}</td>
                  <td>{item.tdsPercentage}</td>
                  <td>{item.cdAmt}</td>
                  <td>{item.cdPercentage}</td>
                  <td>{item.rdAmt}</td>
                  <td>{item.rdPercentage}</td>
                  <td>{item.otherAmt}</td>
                  <td>{item.otherPercentage}</td>
                  <td>{item.roundOff}</td>
                </tr>
              );
            })}
          </tbody>
        )}
      </table>
      <Pagination
        defaultCurrent={1}
        total={tableDataView.total}
        pageSize={pageSize}
        pageSizeOptions={["20", "50", "100"]}
        onChange={handlePageChange}
        className={`${tableDataViewLoading ? 'hidden' : 'block'} text-right m-30px`}
      />
    </div>
  );
};

export default Payment;
