/* eslint-disable @typescript-eslint/strict-boolean-expressions */
/* eslint-disable @typescript-eslint/no-confusing-void-expression */
/* eslint-disable @typescript-eslint/explicit-function-return-type */
import React, { useState, useRef, useEffect } from "react";
import { Input, Table, Button, Row, Col, DatePicker, Form, Select } from "antd";
import type { ColumnsType } from "antd/es/table";
import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { type RootState } from "../../redux/store";
import { fetchLedgerDescriptionWithNames } from "../ledger/slice";
import { clearGeneralLedgerStatus, createGeneralLedger } from "./slice";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";
import { ApiStatus } from "../jetSequence/slice";
import dayjs from "dayjs";


const { Option } = Select;

interface LedgerEntry {
    key: number;
    ledgerId: number | null;
    ledger: string;
    description: string;
    amount: number;
    type: "Credit" | "Debit";
}

const GeneralLedger: React.FC = () => {
    const [date, setDate] = useState<dayjs.Dayjs | null>(dayjs());
    const [description, setDescription] = useState<string>("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitDisabled, setIsSubmitDisabled] = useState(true);
    const dispatch = useAppDispatch();
    const { ledgerDescList } = useAppSelector(
        (state: RootState) => state.ledger,
    );
    const { generalLedgerStatus, generalLedgerMessage } = useAppSelector(
        (state: RootState) => state.generalLedger,
    );

    const initialEntries = (type: "Credit" | "Debit") => [
        {
            key: 1,
            ledgerId: null,
            ledger: "",
            description: "",
            amount: 0,
            type,
        },
    ];

    useEffect(() => {
        // eslint-disable-next-line @typescript-eslint/no-floating-promises
        dispatch(fetchLedgerDescriptionWithNames());
    }, []);

    useEffect(() => {

        if (generalLedgerStatus === ApiStatus.success) {
            showSuccessMessage(generalLedgerMessage);
            setIsLoading(false);
            setDate(dayjs());
            setDescription("");
            setCreditEntries(initialEntries("Credit"));
            setDebitEntries(initialEntries("Debit"));
        }

        if (generalLedgerStatus === ApiStatus.error) {
            showErrorMessage(generalLedgerMessage);
            dispatch(clearGeneralLedgerStatus());
            setIsLoading(false);
        }
    }, [generalLedgerMessage, generalLedgerStatus]);

    const [creditEntries, setCreditEntries] = useState<LedgerEntry[]>(
        initialEntries("Credit"),
    );

    const [debitEntries, setDebitEntries] = useState<LedgerEntry[]>(
        initialEntries("Debit"),
    );

    const creditLedgerRefs = useRef<Map<number, any>>(new Map());
    const debitLedgerRefs = useRef<Map<number, any>>(new Map());

    const handleInputChange = (
        value: string | number,
        key: number,
        field: keyof LedgerEntry,
        type: "Credit" | "Debit",
    ) => {
        const setEntries =
            type === "Credit" ? setCreditEntries : setDebitEntries;
        const entries = type === "Credit" ? creditEntries : debitEntries;

        const newEntries = entries.map((entry) =>
            entry.key === key ? { ...entry, [field]: value } : entry,
        );
        setEntries(newEntries);
    };

    const handleLedgerChange = (
        ledgerId: number,
        key: number,
        type: "Credit" | "Debit",
    ) => {
        const selectedLedger: any = ledgerDescList.find(
            (ledger: any) => ledger.ledgerId === ledgerId,
        );
        // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
        if (selectedLedger) {
            const setEntries =
                type === "Credit" ? setCreditEntries : setDebitEntries;
            const entries = type === "Credit" ? creditEntries : debitEntries;

            const newEntries = entries.map((entry) =>
                entry.key === key
                    ? {
                        ...entry,
                        ledgerId: selectedLedger.ledgerId,
                        ledger: selectedLedger.ledgerName,
                    }
                    : entry,
            );
            setEntries(newEntries);
        }
    };

    const handleKeyPress = (
        e: React.KeyboardEvent<HTMLInputElement>,
        type: "Credit" | "Debit",
    ) => {
        if (e.key === "Enter") {
            addNewEntry(type);
        }
    };

    const addNewEntry = (type: "Credit" | "Debit") => {
        const entries = type === "Credit" ? creditEntries : debitEntries;
        const setEntries =
            type === "Credit" ? setCreditEntries : setDebitEntries;
        const ledgerRefs =
            type === "Credit" ? creditLedgerRefs : debitLedgerRefs;

        const lastEntry = entries[entries.length - 1];
        if (lastEntry.amount !== 0) {
            const newKey = lastEntry.key + 1;
            setEntries([
                ...entries,
                {
                    key: newKey,
                    ledgerId: null,
                    ledger: "",
                    description: "",
                    amount: 0,
                    type,
                },
            ]);
            setTimeout(() => ledgerRefs.current.get(newKey)?.focus(), 0);
        }
    };

    const handleDeleteRow = (key: number, type: "Credit" | "Debit") => {
        const setEntries =
            type === "Credit" ? setCreditEntries : setDebitEntries;
        const entries = type === "Credit" ? creditEntries : debitEntries;

        if (entries.length > 1) {
            const filteredEntries = entries.filter(
                (entry) => entry.key !== key,
            );
            setEntries(filteredEntries);
        } else {
            setEntries(initialEntries(type));
        }
    };

    useEffect(() => {
        const totalCredits = getTotalAmount(creditEntries);
        const totalDebits = getTotalAmount(debitEntries);
        setIsSubmitDisabled(totalCredits !== totalDebits || !date);
    }, [creditEntries, debitEntries, date]);

    const getTotalAmount = (entries: LedgerEntry[]) =>
        entries.reduce((total, entry) => total + entry.amount, 0);

    const columns: ColumnsType<LedgerEntry> = [
        {
            title: "Ledger",
            dataIndex: "ledger",
            width: 150,
            render: (_, record) => (
                <Select
                    ref={(input) => {
                        // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
                        if (input) {
                            const ledgerRefs =
                                record.type === "Credit"
                                    ? creditLedgerRefs
                                    : debitLedgerRefs;
                            ledgerRefs.current.set(record.key, input);
                        }
                    }}
                    value={record.ledgerId}
                    onChange={(value) => { handleLedgerChange(value, record.key, record.type); }
                    }
                    className="w-[150px]"
                    showSearch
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
            ),
        },
        {
            title: "Description",
            dataIndex: "description",
            render: (_, record) => (
                <Input
                    value={record.description}
                    onChange={(e) => {
                        handleInputChange(
                            e.target.value,
                            record.key,
                            "description",
                            record.type,
                        );
                    }
                    }
                />
            ),
        },
        {
            title: "Amount",
            dataIndex: "amount",
            render: (_, record) => (
                <Input
                    type="number"
                    value={record.amount}
                    onChange={(e) => {
                        handleInputChange(
                            Number(e.target.value),
                            record.key,
                            "amount",
                            record.type,
                        );
                    }
                    }
                    onKeyDown={(e) => { handleKeyPress(e, record.type); }}
                />
            ),
        },
        {
            title: "Action",
            dataIndex: "action",
            render: (_, record) => (
                
                    <Button className="!h-[32px] flex items-center justify-center"
                        icon={<DeleteOutlined />}
                        onClick={() => { handleDeleteRow(record.key, record.type); }}
                    />

            ),
        },
    ];

    const handleSubmit = () => {
        const allEntries = [...creditEntries, ...debitEntries].filter(
            (entry) => entry.ledger || entry.description || entry.amount !== 0,
        );
        if (allEntries.length === 0) {
            showErrorMessage("no Entries added");
            return;
        }
        const submissionData = {
            date: date?.format("YYYY-MM-DD"),
            description,
            transactionData: allEntries,
        };
        console.log("Submitted Ledger Entries:", submissionData);
        dispatch(createGeneralLedger(submissionData) as any);
    };

    return (
        <Form layout="vertical">
            <Row gutter={16} >
                <Col span={8}>
                    <Form.Item
                        label="Date"
                        required
                        name="date"
                        rules={[
                            {
                                required: true,
                                message: "Please Select Date!",
                            },
                        ]}
                    >
                        <DatePicker
                            value={date}
                            onChange={(date) => { setDate(date); }}
                            format="DD-MM-YYYY"
                            className="w-full"
                        />
                    </Form.Item>
                </Col>
                <Col span={16}>
                    <Form.Item label="Description" name="description">
                        <Input
                            placeholder="Description"
                            value={description}
                            onChange={(e) => { setDescription(e.target.value); }}
                        />
                    </Form.Item>
                </Col>
            </Row>
            <Row gutter={16}>
                <Col span={12}>
                    <h3><b>CREDIT</b></h3>
                    <Table
                        dataSource={creditEntries}
                        columns={columns}
                        pagination={false}
                        bordered
                        size="small"
                        summary={() => (
                            <Table.Summary fixed>
                                <Table.Summary.Row>
                                    <Table.Summary.Cell colSpan={2} index={1}>
                                        <strong>Total:</strong>
                                    </Table.Summary.Cell>
                                    <Table.Summary.Cell index={2}>
                                        <strong>
                                            {getTotalAmount(creditEntries)}
                                        </strong>
                                    </Table.Summary.Cell>
                                    <Table.Summary.Cell index={3}>
                                        <Button className="!h-[32px] flex items-center justify-center"
                                            icon={<PlusOutlined />}
                                            onClick={() => { addNewEntry("Credit"); }
                                            }
                                        />
                                    </Table.Summary.Cell>
                                </Table.Summary.Row>
                            </Table.Summary>
                        )}
                    />
                </Col>
                <Col span={12}>
                    <h3><b>DEBIT</b></h3>
                    <Table
                        dataSource={debitEntries}
                        columns={columns}
                        pagination={false}
                        bordered
                        size="small"
                        summary={() => (
                            <Table.Summary fixed>
                                <Table.Summary.Row>
                                    <Table.Summary.Cell colSpan={2} index={1}>
                                        <strong>Total:</strong>
                                    </Table.Summary.Cell>
                                    <Table.Summary.Cell index={2}>
                                        <strong>
                                            {getTotalAmount(debitEntries)}
                                        </strong>
                                    </Table.Summary.Cell>
                                    <Table.Summary.Cell index={3}>
                                        <Button className="!h-[32px] flex items-center justify-center"
                                            icon={<PlusOutlined />}
                                            onClick={() => { addNewEntry("Debit"); }}
                                        />
                                    </Table.Summary.Cell>
                                </Table.Summary.Row>
                            </Table.Summary>
                        )}
                    />
                </Col>
            </Row>
            <div className="text-right mt-5">
                <Button
                    type="primary"
                    onClick={handleSubmit}
                    loading={isLoading}
                    disabled={isSubmitDisabled}
                >
                    Submit
                </Button>
            </div>
        </Form>
    );
};

export default GeneralLedger;
