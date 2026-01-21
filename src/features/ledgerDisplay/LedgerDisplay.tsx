/* eslint-disable @typescript-eslint/no-unsafe-argument */
import React, { useEffect, useRef } from "react";
import { Form, DatePicker, Row, Col, Select, Table, Button, Typography } from "antd";
import dayjs from "dayjs";
import type { ColumnsType } from "antd/es/table";
import './LedgerDisplay.css'
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { type RootState } from "../../redux/store";
import { fetchLedgerDescriptionWithNames } from "../ledger/slice";
import { fetchLedgerDisplayData } from "./slice";
import { useReactToPrint } from "react-to-print";
import PrintLedgerDisplay from "./PrintLedgerDisplay";
const { Option } = Select;

const LedgerDisplay: React.FC = () => {
    const { Title } = Typography;
    const dispatch = useAppDispatch();
    const { ledgerDescList } = useAppSelector(
        (state: RootState) => state.ledger,
    );
    const { trnasactionList } = useAppSelector(
        (state: RootState) => state.ledgerDisplay,
    );

    const componentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        dispatch(fetchLedgerDescriptionWithNames() as any);
    }, [dispatch]);

    const columns: ColumnsType<any> = [

        {
            title: "Sr.",
            dataIndex: "srNo.",
            width: 80,
            render: (_: any, __: any, index: number) => index + 1,
        },
        {
            title: "Date",
            dataIndex: "date",
        },
        {
            title: "Description",
            dataIndex: "description",
        },
        {
            title: "Debit",
            dataIndex: "debit",
        },
        {
            title: "Credit",
            dataIndex: "credit",
        },
        {
            title: "Balance",
            dataIndex: "balance",
        },

    ];

    const buildQueryParams = (params: Record<string, any>): any => {
        const query = new URLSearchParams();

        Object.keys(params).forEach((key) => {
            if (
                params[key] !== null &&
                params[key] !== undefined &&
                params[key] !== ""
            ) {
                // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                query.append(key, params[key]);
            }
        });
        return query.toString();
    };

    const onFinish = (values: any): any => {
        const fromDateValue = dayjs(values.fromDate).format("YYYY-MM-DD");
        values.fromDate = fromDateValue;
        const toDateValue = dayjs(values.toDate).format("YYYY-MM-DD");
        values.toDate = toDateValue;
        const queryParams = buildQueryParams(values);
        dispatch(fetchLedgerDisplayData(queryParams) as any)
    }


    const processData = (data: any[]): any => {
        let balance = 0;
        let totalCredit = 0;
        let totalDebit = 0;

        const processedData = data.map((item, index) => {
            let credit = 0;
            let debit = 0;

            // Check if type is Credit or Debit
            if (item.type === "Credit") {
                credit = item.amount;
                totalCredit += credit;
                balance += credit;
            } else if (item.type === "Debit") {
                debit = item.amount;
                totalDebit += debit;
                balance -= debit;
            }

            // Format each item for the table
            return {
                key: index,
                srNo: index + 1,
                // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
                date: item.updatedDate ? new Date(item.updatedDate).toLocaleDateString() : null, // Convert date to a readable format
                description: item.description,
                credit: (credit !== 0) || null,
                debit: (debit !== 0) || null,
                balance: +balance.toFixed(2),
            };
        });

        return { processedData, totalCredit, totalDebit, closingBalance: balance };
    }

    const { processedData, totalCredit, totalDebit, closingBalance } = processData(trnasactionList.data);

    const handlePrint = useReactToPrint({
        contentRef: componentRef,
    });

    return (
        <div>
            <Form
                layout="vertical"
                onFinish={onFinish}
            >
                <Row gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }} align='bottom'>
                    <Col xs={24} sm={8} md={8} lg={8}>
                        <Form.Item
                            label="Select Ledger"
                            required
                            name="ledgerId"
                        >
                            <Select
                                showSearch
                                placeholder="Select Ledger"
                                optionFilterProp="children"
                                filterOption={(input: any, option: any) =>
                                    option.children
                                        .toLowerCase()
                                        .indexOf(input.toLowerCase()) >= 0
                                }
                            >
                                {ledgerDescList?.map((ledger: any) => (
                                    <Option key={ledger.ledgerId} value={ledger.ledgerId}>
                                        {ledger.ledgerName}
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={6}>
                        <Form.Item
                            label="From"
                            name="fromDate"
                            rules={[
                                {
                                    required: true,
                                    message: "Please select Date",
                                },
                            ]}
                        >
                            <DatePicker className="w-full"/>
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={6}>
                        <Form.Item
                            label="To"
                            name="toDate"
                            rules={[
                                {
                                    required: true,
                                    message: "Please select Date",
                                },
                            ]}
                        >
                            <DatePicker className="w-full"
                            />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={3}>
                        <Form.Item>
                            <Button
                                type="primary"
                                htmlType="submit">
                                Search
                            </Button>
                        </Form.Item>
                    </Col>

                </Row>
            </Form>

            {/* <Table
                columns={columns}
                onRow={() => ({
                    style: {
                        padding: '10px',      // Add padding here
                    },
                })} /> */}
            {/* Closing Balance at the Top */}
            <Row justify='end'>
                <Col span={12}>
                    <Title level={5} className="flex justify-between">
                        <div>Total Credit: {totalCredit.toFixed(2)}</div>
                        <div>Total Debit: {totalDebit.toFixed(2)}</div>
                        <div>Closing Balance:{" "}
                        {closingBalance.toFixed(2)}</div>
                    </Title>
                </Col>
            </Row>
            <Table
                columns={columns}
                dataSource={processedData}
                pagination={false}  // Disable pagination for a balance sheet-like view
                bordered
                size="small"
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
             <Row justify='end' className="mt-2">
                <Col span={12}>
                    <Title level={5} className="flex justify-between">
                        <div>Total Credit: {totalCredit.toFixed(2)}</div>
                        <div>Total Debit: {totalDebit.toFixed(2)}</div>
                        <div>Closing Balance:{" "}
                        {closingBalance.toFixed(2)}</div>
                    </Title>
                </Col>
            </Row>

            <Button type="primary" onClick={() => {handlePrint()}}>
                Print as PDF
            </Button>

            <div className="hidden">
                <PrintLedgerDisplay
                    ref={componentRef}
                    data={processedData}
                    totalCredit={totalCredit}
                    totalDebit={totalDebit}
                    closingBalance={closingBalance}
                />
            </div>
        </div>
    )
}

export default LedgerDisplay;