import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { SearchOutlined, CloseOutlined } from "@ant-design/icons";
import "../../stockbatch/View/view.css";
import { Button, Input, Pagination, Spin } from "antd";
import { getDispatchSignView, putSignDispatchAsync } from "../DispatchAction";

const SignDispatch: React.FC = () => {
  const [isSearchOpenParty, setIsSearchOpenParty] = useState(true);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [allField, setAllField] = useState({});
  const [partyName, setPartyName] = useState("");

  const dispatch = useAppDispatch();
  const { dataViewSign, viewSignLoading, dataSign } = useAppSelector(
    (state: any) => state.dispatch,
  );

  useEffect(() => {
    if (dataSign !== null && dataSign !== false) {
      const data = { ...allField, pageNo, perPage: pageSize };
      dispatch(getDispatchSignView(data));
    }
  }, [dataSign]);

  useEffect(() => {
    const data = { ...allField, pageNo, perPage: pageSize };
    dispatch(getDispatchSignView(data));
  }, [allField]);

  const handlePageChange = (pageNumber: number, pageSize: number): void => {
    setPageNo(pageNumber);
    setPageSize(pageSize);
    const data = { ...allField, pageNo: pageNumber, perPage: pageSize };
    dispatch(getDispatchSignView(data));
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

  const handlerSign = (id: any): void => {
    const data = {
      id,
      signByParty: true,
    };
    dispatch(putSignDispatchAsync(data));
  };

  return (
    <div className="table-data rounded-md">
      <table className="custom-table overflow-hidden rounded-md">
        <thead>
          <tr>
            <th className="w-30px">S.No</th>
            <th className="w-100px">Challan Date</th>
            <th className="w-150px">
              {isSearchOpenParty ? (
                <div className="flex items-center justify-between">
                  <span>Party Name</span>
                  <span
                    onClick={() => {
                      setIsSearchOpenParty(false);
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
                      setPartyName(e.target.value);
                    }}
                    className="w-full p-5px box-border"
                  />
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
            <th className="w-100px">Invoice No.</th>
            <th className="w-100px">Master Name</th>
            <th className="w-250px">Lot No</th>
            <th className="w-100px">Total Amount</th>
            <th className="w-80px">Sign</th>
          </tr>
        </thead>
        {viewSignLoading === true && (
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
        {viewSignLoading === false && (
          <tbody>
            {dataViewSign?.list?.map((item: any, index: any) => {
              // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
              const dateObject = new Date(item.m_createdDate);
              const day: number = dateObject.getUTCDate();
              const month: number = dateObject.getUTCMonth() + 1;
              const year: number = dateObject.getUTCFullYear();
              const formattedDay: string =
                day < 10 ? "0" + String(day) : String(day);
              const formattedMonth: string =
                month < 10 ? "0" + String(month) : String(month);
              const formattedDate: string = `${formattedDay}-${formattedMonth}-${year}`;

              const strLot = item.lotNos;
              const arrLot = strLot === null ? [] : strLot.split(",");
              const lotNo = (
                <div className="flex flex-wrap gap-2">
                  {arrLot.map((item: any) => {
                    return (
                      <span
                        key={item}
                        className="border-primary border px-1 py-1 rounded-md"
                      >
                        {item}
                      </span>
                    );
                  })}
                </div>
              );

              return (
                <tr key={index}>
                  <td>{+index + 1 + (pageNo - 1) * pageSize}</td>
                  <td>{formattedDate}</td>
                  <td>{item.m_partyName}</td>
                  <td>{item.m_invoiceNo}</td>
                  <td>{item.md_masterName}</td>
                  <td>{lotNo}</td>
                  <td>{item.totalAmt}</td>
                  <td>
                    <Button
                      className="!h-30px flex items-center justify-center"
                      onClick={() => {
                        handlerSign(item.m_id);
                      }}
                    >
                      Sign
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        )}
      </table>
      <Pagination
        defaultCurrent={1}
        total={dataViewSign.total}
        pageSize={pageSize}
        pageSizeOptions={["20", "50", "100"]}
        onChange={handlePageChange}
        className={`text-right m-30px ${viewSignLoading === true ? 'hidden' : 'block'}`}
      />
    </div>
  );
};

export default SignDispatch;
