/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { SearchOutlined, CloseOutlined } from "@ant-design/icons";
import "../../stockbatch/View/view.css";
import { Input, Pagination, Spin, Table } from "antd";
import { clearPrintStatus, fetchViewList, printCreditNote } from "../slice";
import { ApiStatus } from "../../jetSequence/slice";

const ViewCreditNote: React.FC = () => {
  const [isSearchOpenParty, setIsSearchOpenParty] = useState(true);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [allField, setAllField] = useState({});
  const [partyName, setPartyName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const dispatch = useAppDispatch();

  const { viewList, viewListStatus, printStatus, print } = useAppSelector(
    (state: any) => state.creditNote,
  );

  useEffect(() => {
    if (viewListStatus === ApiStatus.success) {
      setIsLoading(false);
    } else if (viewListStatus === ApiStatus.error) {
      setIsLoading(false);
    }
  }, [viewListStatus]);

  useEffect(() => {
    const data = { ...allField, pageNo, perPage: pageSize };
    dispatch(fetchViewList(data) as any);
  }, [dispatch]);

  useEffect(() => {
    const data = { ...allField, pageNo, perPage: pageSize };
    dispatch(fetchViewList(data) as any);
  }, [allField]);

  const handlePageChange = (pageNumber: number, pageSize: number): void => {
    setPageNo(pageNumber);
    setPageSize(pageSize);
    const data = { ...allField, pageNo: pageNumber, perPage: pageSize };
    dispatch(fetchViewList(data) as any);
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

  useEffect(() => {
    if (printStatus === ApiStatus.success) {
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
                <embed src="data:application/pdf;base64,${print}" type="application/pdf" style="width: 100%; height: 100vh;" />
              </body>
            </html>
          `);
          printWindow.document.close();
        } else {
          console.error(
            "Failed to open a new window. Please allow pop-ups for this website.",
          );
        }
        dispatch(clearPrintStatus());
      }, 100);
    }
  }, [printStatus]);

  const columns = [
    {
      title: "S.No",
      dataIndex: "sno",
      key: "sno",
      render: (_: any, __: any, index: number) =>
        index + 1 + (pageNo - 1) * pageSize,
    },
    {
      title: "Created Date",
      dataIndex: "crnDate",
      key: "crnDate",
      render: (date: string) => {
        const dateObject = new Date(date);
        const day = dateObject.getUTCDate();
        const month = dateObject.getUTCMonth() + 1;
        const year = dateObject.getUTCFullYear();
        const formattedDay = day < 10 ? "0" + day : day;
        const formattedMonth = month < 10 ? "0" + month : month;
        return `${formattedDay}-${formattedMonth}-${year}`;
      },
    },
    {
      title: "Party Name",
      dataIndex: "partyName",
      key: "partyName",
      render: (text: string, _record: any) =>
        isSearchOpenParty ? (
          <div className="flex justify-between">
            <span>{text}</span>
            <SearchOutlined
              onClick={() => {
                setIsSearchOpenParty(false);
              }}
            />
          </div>
        ) : (
          <div className="flex justify-between">
            <Input
              type="text"
              placeholder="Search..."
              onPressEnter={handleKeyPress}
              onChange={(e) => {
                setPartyName(e.target.value);
              }}
              value={partyName}
            />
            <CloseOutlined
              onClick={() => {
                setIsSearchOpenParty(true);
                setPartyName("");
                if (partyName.length > 2) {
                  setAllField((pre) => ({ ...pre, partyName: "" }));
                }
              }}
            />
          </div>
        ),
    },
    {
      title: "Party Code",
      dataIndex: "partyCode",
      key: "partyCode",
    },
    {
      title: "HSN",
      dataIndex: "hsn",
      key: "hsn",
    },
    {
      title: "TaxAmt",
      dataIndex: "taxAmt",
      key: "taxAmt",
    },
    {
      title: "Net Amount",
      dataIndex: "netAmt",
      key: "netAmt",
    },
    {
      title: "CRN No",
      dataIndex: "invoiceNo",
      key: "invoiceNo",
      render: (_: any, record: any) => {
        return (
          <Spin spinning={printStatus === ApiStatus.loading}>
            <span
              onClick={() => dispatch(printCreditNote(record.crnId) as any)}
              className="cursor-pointer underline text-primary font-semibold"
            >
              {record.invoiceNo}
            </span>
          </Spin>
        );
      },
    },
  ];

  return (
    <div>
      <Spin spinning={isLoading}>
        <Table
          columns={columns}
          // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
          dataSource={viewList?.list || []}
          pagination={false}
          rowKey="crnId"
          size="small"
          bordered
        />
      </Spin>
      <Pagination
        defaultCurrent={1}
        showSizeChanger
        // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
        total={viewList?.total || 0}
        pageSize={pageSize}
        pageSizeOptions={["20", "50", "100"]}
        onChange={handlePageChange}
        className="text-right m-8"
      />
    </div>
  );
};

export default ViewCreditNote;
