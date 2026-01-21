import { Table, Form, Button } from "antd";
import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getPaymentDataAsync, postPaymentDataAsync } from "./dasboardAction";

const Payment: React.FC = () => {
  const [form] = Form.useForm();
  const [DataSource, setDataSource] = useState<any>([]);
  const [tableValue, setTableValue] = useState<any>([]);
  const [sendTableData, setSendTableData] = useState<any>([]);

  const dispatch = useAppDispatch();
  const { tableData, tableStatus } = useAppSelector(
    (state: any) => state.dashboard
  );

  useEffect(() => {
    if (tableStatus === true) {
      dispatch(getPaymentDataAsync());
    }
  }, [tableStatus]);

  useEffect(() => {
    setTableValue(tableData);
    updateTable();
  }, [tableData]);

  useEffect(() => {
    updateSelectedItems();
    updateTable();
  }, [tableValue]);

  const columns = [
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Party Name",
      dataIndex: "partyName",
      key: "partyName",
    },
    {
      title: "Bill Amount",
      dataIndex: "billAmt",
      key: "billAmt",
    },
    {
      title: "Amount Paid",
      dataIndex: "amountPaid",
      key: "amountPaid",
    },
    {
      title: "TDS Amount",
      dataIndex: "tds",
      key: "tds",
    },
    {
      title: "TDS Percentage",
      dataIndex: "tdsPercentage",
      key: "tdsPercentage",
    },
    {
      title: "CD",
      dataIndex: "cd",
      key: "cd",
    },
    {
      title: "CD Percentage",
      dataIndex: "cdPercentage",
      key: "cdPercentage",
    },
    {
      title: "RD",
      dataIndex: "rd",
      key: "rd",
    },
    {
      title: "RD Percentage",
      dataIndex: "rdPercentage",
      key: "rdPercentage",
    },
    {
      title: "Other",
      dataIndex: "other",
      key: "other",
    },
    {
      title: "Other Percentage",
      dataIndex: "otherPercentage",
      key: "otherPercentage",
    },
    {
      title: "Round Off",
      dataIndex: "roundOff",
      key: "roundOff",
    },
    {
      title: "Verify",
      dataIndex: "verify",
      key: "verify",
    },
    {
      title: "Debit",
      dataIndex: "debit",
      key: "debit",
    },
  ];

  const handleCheckboxChange = (id: any, checkboxName: any): void => {
    setTableValue((prevData: any) =>
      prevData.map((item: any) =>
      // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
      item.id === id ? { ...item, [checkboxName]: !item[checkboxName] } : item
      )
    );
  };

  const updateTable = (): void => {
    const dataSourceCopy =
      tableValue.length > 0 &&
      tableValue?.map((data: any, index: any) => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        const date = new Date(data.createdDate);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const formattedDate =  day + "-" + month + "-" + year;
        return {
          key: `form-${index}`,
          date: formattedDate,
          partyName: data.partyName,
          billAmt: data.billAmt,
          amountPaid: data?.billPaid?.toFixed(1),
          tds: data.tdsAmt?.toFixed(1),
          tdsPercentage: data.tdsPercentage,
          cd: data.cdAmt?.toFixed(1),
          cdPercentage: data.cdPercentage,
          rd: data.rdAmt?.toFixed(1),
          rdPercentage: data.rdPercentage,
          other: data.otherAmt?.toFixed(1),
          otherPercentage: data.otherPercentage,
          roundOff:data.roundOff,
          verify: (
            <input
              className="user-checkbox"
              type="checkbox"
              checked={data.verify}
              onChange={() => {
                handleCheckboxChange(data.id, "verify");
              }}
            />
          ),
          debit: (
            <input
              className="user-checkbox"
              type="checkbox"
              checked={data.debit}
              onChange={() => {
                handleCheckboxChange(data.id, "debit");
              }}
            />
          ),
        };
      });
    setDataSource(dataSourceCopy);
  };

  const updateSelectedItems = (): void => {
    const selected = tableValue
      .filter((item: any) => (item.verify === true) || (item.debit === true))
      .map(({ id, verify, debit }: any) => ({
        id,
        verify,
        debit,
      }));
    setSendTableData(selected);
  };

  const onSubmit = (): void => {
    dispatch(postPaymentDataAsync(sendTableData));
  };

  return (
    <>
      <div className="dashboard-content user-home overflow-auto">
        <Form layout="vertical" onFinish={onSubmit} form={form}>
          <div>
            <Table
              dataSource={DataSource}
              columns={columns}
              size="small"
              pagination={{
                defaultPageSize: 10,
                showSizeChanger: true,
              }}
            />
            <div className="user-submit pb-4">
              <Button>Cancel</Button>
              <Button className="submit-btn" htmlType="submit">
                Submit
              </Button>
            </div>
          </div>
        </Form>
      </div>
    </>
  );
};

export default Payment;
