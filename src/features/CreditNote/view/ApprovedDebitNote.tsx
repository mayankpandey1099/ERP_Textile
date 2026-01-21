import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { SearchOutlined, CloseOutlined, CheckCircleOutlined, DeleteOutlined, PrinterOutlined } from "@ant-design/icons";
import "../../stockbatch/View/view.css";
import { Button, Input, Pagination, Popconfirm, Spin, Table } from "antd";
import {
  asyncDeleteCreditNote,
  clearDeleteStatus,
  clearPostDebitNoteStatus,
  clearPrintDebitStatus,
  fetchCreateDebitNoteList,
  postCreateDebitNote,
  printDebitNote,
} from "../slice";
import { ApiStatus } from "../../jetSequence/slice";

const ApprovedDebitNote: React.FC = () => {
  const [isSearchOpenParty, setIsSearchOpenParty] = useState(true);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [allField, setAllField] = useState({});
  const [partyName, setPartyName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const dispatch = useAppDispatch();

  const { postDebitNoteStatus, debitNoteList, debitNoteListStatus, printDebitStatus, deleteCreditNote, printDebit} =
    useAppSelector((state: any) => state.creditNote);

  useEffect(() => {
    if (debitNoteListStatus === ApiStatus.success) {
      setIsLoading(false);
    } else if (debitNoteListStatus === ApiStatus.error) {
      setIsLoading(false);
    }
  }, [debitNoteListStatus]);

  useEffect(() => {
    const data = { ...allField, pageNo, perPage: pageSize };
    dispatch(fetchCreateDebitNoteList(data) as any);
  }, [dispatch]);

  useEffect(() => {
    if (postDebitNoteStatus === ApiStatus.success || deleteCreditNote === ApiStatus.success) {
      const data = { ...allField, pageNo, perPage: pageSize };
      dispatch(fetchCreateDebitNoteList(data) as any);
      dispatch(clearDeleteStatus());
      dispatch(clearPostDebitNoteStatus() as any);
    }
  }, [postDebitNoteStatus, deleteCreditNote]);

  useEffect(() => {
    const data = { ...allField, pageNo, perPage: pageSize };
    dispatch(fetchCreateDebitNoteList(data) as any);
  }, [allField]);

  useEffect(() => {
      if (printDebitStatus === ApiStatus.success) {
        setTimeout(() => {
          const printWindow = window.open() as Window;
          if (printWindow !== window) {
            printWindow.document.write(`
                <html>
                  <head>
                    <title>Print</title>
                  </head>
                  <body>
                    <embed src="data:application/pdf;base64,${printDebit}" type="application/pdf" style="width: 100%; height: 100vh;" />
                  </body>
                </html>
              `);
            printWindow.document.close();
          } else {
            console.error(
              "Failed to open a new window. Please allow pop-ups for this website.",
            );
          }
          dispatch(clearPrintDebitStatus());
        }, 100);
      }
    }, [printDebitStatus]);

  const handlePageChange = (pageNumber: number, pageSize: number): void => {
    setPageNo(pageNumber);
    setPageSize(pageSize);
    const data = { ...allField, pageNo: pageNumber, perPage: pageSize };
    dispatch(fetchCreateDebitNoteList(data) as any);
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
    dispatch(postCreateDebitNote(id) as any);
  };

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
      dataIndex: "createdDate",
      key: "createdDate",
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
      title: "Description",
      dataIndex: "item",
      key: "item",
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
      title: "Approved",
      dataIndex: "crnId",
      key: "crnId",
      width: 50,
      render: (_: any, record: any) => (
        <div className="flex justify-center gap-2">
          <Button
            size="middle"
            type="text"
            icon={<CheckCircleOutlined />}
            onClick={() => {
              handlerSign(record.crnId);
            }}
            loading={postDebitNoteStatus===ApiStatus.loading}
          />
          <Popconfirm
            title="Are you sure you want to delete this debit note?"
            onConfirm={() => {
              dispatch(asyncDeleteCreditNote(record.crnId));
            }}
            okText="Yes"
            cancelText="No"
          >
            <Button
              size="middle"
              type="text"
              icon={<DeleteOutlined />}
              loading={deleteCreditNote === ApiStatus.loading}
            />
          </Popconfirm>
          <Button
            size="middle"
            type="text"
            icon={<PrinterOutlined />}
            onClick={() => {
              dispatch(printDebitNote(record.crnId));
            }}
            loading={printDebitStatus === ApiStatus.loading}
          />
        </div>
      ),
    },
  ];

  return (
    <div >
      <Spin spinning={isLoading}>
        <Table
          columns={columns}
          // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
          dataSource={debitNoteList?.list || []}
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
        total={debitNoteList?.total || 0}
        pageSize={pageSize}
        pageSizeOptions={["20", "50", "100"]}
        onChange={handlePageChange}
        className="text-end my-3"
      />
    </div>
  );
};

export default ApprovedDebitNote;
