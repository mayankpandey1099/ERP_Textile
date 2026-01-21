/* eslint-disable react/display-name */
import React from "react";
import { Typography, Table } from "antd";

const { Title } = Typography;

interface PrintLedgerDisplayProps {
  data: Array<{
    key: number;
    srNo: number;
    date: string | null;
    description: any;
    credit: number | null;
    debit: number | null;
    balance: number;
  }>;
  totalCredit: number;
  totalDebit: number;
  closingBalance: number;
}

const PrintLedgerDisplay = React.forwardRef<HTMLDivElement, PrintLedgerDisplayProps>(
  ({ data, totalCredit, totalDebit, closingBalance }, ref) => {
    const columns = [
      { title: "Sr.", dataIndex: "srNo", key: "srNo", width: 80 },
      { title: "Date", dataIndex: "date", key: "date" },
      { title: "Description", dataIndex: "description", key: "description" },
      { title: "Debit", dataIndex: "debit", key: "debit" },
      { title: "Credit", dataIndex: "credit", key: "credit" },
      { title: "Balance", dataIndex: "balance", key: "balance" },
    ];

    return (
      <div ref={ref}>
        <Title level={5}>Ledger Report</Title>
        <Table
          columns={columns}
          dataSource={data}
          pagination={false}
          bordered
          summary={() => (
            <Table.Summary fixed>
              <Table.Summary.Row>
                <Table.Summary.Cell index={0} colSpan={3}>
                  <strong>Total</strong>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={1}>
                  <strong>{totalDebit.toFixed(2)}</strong>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={2}>
                  <strong>{totalCredit.toFixed(2)}</strong>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={3}>
                  <strong>{closingBalance.toFixed(2)}</strong>
                </Table.Summary.Cell>
              </Table.Summary.Row>
            </Table.Summary>
          )}
        />
      </div>
    );
  }
);

export default PrintLedgerDisplay;
