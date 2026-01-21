import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import {
  SearchOutlined,
  CloseOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import "../../stockbatch/View/view.css";
import { Input, Pagination, Spin } from "antd";
import { resetInvoiceState } from "../slice";
import { getDispatchViewAsync, postInvoiceAsync } from "../DispatchAction";
import DeleteModal from "../DeleteModal";

const ViewDispatch: React.FC = () => {
  const [isSearchOpenParty, setIsSearchOpenParty] = useState(true);
  const [isSearchOpenLotNo, setIsSearchOpenLotNo] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [allField, setAllField] = useState({});
  const [partyName, setPartyName] = useState("");
  const [lotNo, setLotNo] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState<any>(null);

  const dispatch = useAppDispatch();
  const { dataView, viewLoading, invoiceData, invoiceLoading } = useAppSelector(
    (state: any) => state.dispatch,
  );

  useEffect(() => {
    const data = { ...allField, pageNo, perPage: pageSize };
    dispatch(getDispatchViewAsync(data));
  }, [allField]);

  const handlePageChange = (pageNumber: number, pageSize: number): void => {
    setPageNo(pageNumber);
    setPageSize(pageSize);
    const data = { ...allField, pageNo: pageNumber, perPage: pageSize };
    dispatch(getDispatchViewAsync(data));
  };

  const handleKeyPress = (e: any): void => {
    if (e.key === "Enter") {
      if (partyName.length > 2) {
        setAllField((pre) => {
          return { ...pre, partyName };
        });
      }
      if (lotNo.length > 2) {
        setAllField((pre) => {
          return { ...pre, lotNo };
        });
      }
    }
  };

  useEffect(() => {
    if (invoiceData !== null) {
      setTimeout(() => {
        // eslint-disable-next-line @typescript-eslint/non-nullable-type-assertion-style
        const printWindow = window.open() as Window;
        if (printWindow !== window) {
          printWindow.document.write(`
            <html>
              <head>
                <title>Print</title>
              </head>
              <body>
                <embed src="data:application/pdf;base64,${invoiceData}" type="application/pdf" style="width: 100%; height: 100vh;" />
              </body>
            </html>
          `);
          printWindow.document.close();
        } else {
          console.error(
            "Failed to open a new window. Please allow pop-ups for this website.",
          );
        }
        dispatch(resetInvoiceState());
      }, 100);
    }
  }, [invoiceData]);

  const handleDeleteInvoice = (item: any)=>{
    setIsModalVisible(true);
    setInvoiceNumber(item.m_invoiceNo);
  }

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
                    <SearchOutlined className="ml-2"/>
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
                    className="w-full p-[5px] box-border" />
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
                    <CloseOutlined className="ml-2"/>
                  </span>
                </div>
              )}
            </th>
            <th className="w-100px">Invoice No.</th>
            <th className="w-150px">Master Name</th>
            <th className="w-250px">
              {isSearchOpenLotNo ? (
                <div className="flex items-center justify-between">
                  <span>Lot No</span>
                  <span
                    onClick={() => {
                      setIsSearchOpenLotNo(false);
                    }}
                  >
                    <SearchOutlined className="ml-2" />
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-between" >
                  <Input
                    type="text"
                    placeholder="Search..."
                    onPressEnter={handleKeyPress}
                    onChange={(e) => {
                      setLotNo(e.target.value);
                    }}
                    className="w-full p-[5px] box-border"/>
                  <span
                    onClick={() => {
                      setIsSearchOpenLotNo(true);
                      setLotNo("");
                      if (lotNo.length > 2) {
                        setAllField((pre) => {
                          return { ...pre, lotNo: "" };
                        });
                      }
                    }}
                  >
                    <CloseOutlined className="ml-2" />
                  </span>
                </div>
              )}
            </th>
            <th className="w-100px">Total Amount</th>
            <th className="w-50px"></th>
          </tr>
        </thead>
        {(viewLoading === true || invoiceLoading === true) && (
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
            </tr>
          </tbody>
        )}
        {viewLoading === false && invoiceLoading === false && (
          <tbody>
            {dataView?.list?.map((item: any, index: any) => {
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
                        key={item} className="border-primary border px-1 py-1 rounded-md">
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
                  <td
                    onClick={() => {
                      dispatch(postInvoiceAsync(item.m_invoiceNo));
                    }}
                    className="cursor-pointer underline text-primary font-semibold">
                    {item.m_invoiceNo}
                  </td>
                  <td>{item.md_masterName}</td>
                  <td>{lotNo}</td>
                  <td>{item.totalAmt}</td>
                  <td className="text-center cursor-pointer"
                    onClick={() => {handleDeleteInvoice(item)}}
                  >
                    <DeleteOutlined className="!h-[32px] !w-[32px] rounded-md flex items-center justify-center border border-[#d9d9d9] mx-auto"/>
                  </td>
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
        className={`text-right m-7 ${viewLoading === true ? 'hidden' : 'block'}`}
      />
      {isModalVisible && (
        <DeleteModal
          isModalVisible={isModalVisible}
          setIsModalVisible={setIsModalVisible}
          invoiceNumber={invoiceNumber}
        />
      )}
    </div>
  );
};

export default ViewDispatch;
