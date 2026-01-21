import React, { useEffect, useState } from "react";
import { Table, Button, Row, Col, Input, Select, Form } from "antd";
import {
    DeleteOutlined,
    EditOutlined,
    RedoOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { RootState } from "../../redux/store";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";
import {
    clearPaymentReceivedDataStatus,
    fetchPendingSaleListByLedgerId,
    postInvoicePayments,
} from "./slice";
import PaymentReceivedPage from "./PaymentReceivedPage";
import { ApiStatus } from "../jetSequence/slice";
import { getPartyNameAsync } from "../quality/QualityAction";

const { Option } = Select;

const initialTaxCharges = {
    tds: "",
    tdsAmt: "",
    cd: "",
    cdAmt: "",
    rd: "",
    rdAmt: "",
    other: "",
    otherAmt: "",
};

const InvoicePayment: React.FC = () => {
    const dispatch = useAppDispatch();
    const [form] = Form.useForm();
    const [selectedBills, setSelectedBills] = useState<string[]>([]);
    const [activeCard, setActiveCard] = useState<string | null>(null);
    const [netAmtSum, setNetAmtSum] = useState<number>(0);
    const [taxAmtSum, setTaxAmtSum] = useState<number>(0);
    const [partyId, setPartyId] = useState<number>(0);
    const [remarks, setRemarks] = useState<string>("");
    const [roundOffAmount, setRoundOffAmount] = useState("");
    const [buttonShower, setButtonShower] = useState<boolean>(true);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [isDivShow, setIsDivShow] = useState(false);
    const [chequeData, setChequeData] = useState<any>([]);
    const [advanceData, setAdvanceData] = useState<any>([]);
    const [data, setData] = useState<{ [key: string]: any }>({});
    const [taxCharges, setTaxCharges] = useState(initialTaxCharges);
    const { partyNameData } =
        useAppSelector((state: any) => state.quality);
    const { addBillPayment } = useAppSelector(
        (state: RootState) => state.salesPayment,
    );
    const { pendingBills } = useAppSelector(
        (state: RootState) => state.salesPayment,
    );
    const [editData, setEditData] = useState<any | null>(null);
    const [isEditMode, setIsEditMode] = useState(false);

    useEffect(() => {
        if (selectedBills.length === 0) {
            setIsDivShow(false);
        } else {
            setIsDivShow(true);
        }
    }, [selectedBills]);

    useEffect(() => {
        dispatch(getPartyNameAsync());
    }, []);

    useEffect(() => {
        if (pendingBills.status === ApiStatus.success) {
            setData(pendingBills.data);
        }
        if (pendingBills.status === ApiStatus.error) {
            showErrorMessage(pendingBills.msg);
        }
    }, [pendingBills]);

    useEffect(() => {
        if (addBillPayment.status === ApiStatus.loading) {
            return;
        }
        if (addBillPayment.status === ApiStatus.success) {
            setSelectedBills([]);
            setActiveCard(null);
            setNetAmtSum(0);
            setTaxAmtSum(0);
            setPartyId(0);
            setRemarks("");
            setChequeData([]);
            setData({});
            setRemarks("");
            setButtonShower(true);
            setIsDivShow(false);
            setRoundOffAmount("");
            setIsModalVisible(false);
            setTaxCharges(initialTaxCharges);
            form.resetFields();
            dispatch(clearPaymentReceivedDataStatus() as any);
            showSuccessMessage(addBillPayment.msg);
        }
        if (addBillPayment.status === ApiStatus.error) {
            showErrorMessage(addBillPayment.msg);
        }
    }, [addBillPayment]);

    const handleCardClick = (key: string) => {
        setActiveCard(activeCard === key ? null : key);
    };

    const handleBillSelect = (
        invoiceNo: string,
        bill: { netAmt: number; taxAmt: number },
    ) => {
        if (selectedBills.includes(invoiceNo)) {
            setSelectedBills(selectedBills.filter((item) => item !== invoiceNo));
            setNetAmtSum((prevSum) => prevSum - bill.netAmt);
            setTaxAmtSum((prevSum) => prevSum - bill.taxAmt);
        } else {
            setSelectedBills([...selectedBills, invoiceNo]);
            setNetAmtSum((prevSum) => prevSum + bill.netAmt);
            setTaxAmtSum((prevSum) => prevSum + bill.taxAmt);
        }
    };

    const handleSelectAll = (
        bills: { invoiceNo: string; netAmt: number; taxAmt: number }[],
    ) => {
        const allInvoiceNos = bills.map((bill) => bill.invoiceNo);
        if (allInvoiceNos.every((invoice) => selectedBills.includes(invoice))) {
            setSelectedBills(
                selectedBills.filter(
                    (invoice) => !allInvoiceNos.includes(invoice),
                ),
            );
            const netAmtToRemove = bills.reduce(
                (sum, bill) => sum + bill.netAmt,
                0,
            );
            const taxAmtToRemove = bills.reduce(
                (sum, bill) => sum + bill.taxAmt,
                0,
            );
            setNetAmtSum((prevSum) => prevSum - netAmtToRemove);
            setTaxAmtSum((prevSum) => prevSum - taxAmtToRemove);
        } else {
            setSelectedBills([...selectedBills, ...allInvoiceNos]);
            const netAmtToAdd = bills.reduce(
                (sum, bill) => sum + bill.netAmt,
                0,
            );
            const taxAmtToAdd = bills.reduce(
                (sum, bill) => sum + bill.taxAmt,
                0,
            );
            setNetAmtSum((prevSum) => prevSum + netAmtToAdd);
            setTaxAmtSum((prevSum) => prevSum + taxAmtToAdd);
        }
    };

    const handleInputChange = (
        value: any,
        isAmount: boolean = false,
        type: "tds" | "rd" | "cd" | "other",
        taxAmtSum: number,
        netAmtSum: number,
    ) => {
        setRoundOffAmount("");
        let newValue = value.replace(/[^0-9]/g, "");
        let newAmount: any = newValue;

        const sum = type === "tds" ? taxAmtSum : netAmtSum;
        const calculatedAmt = Math.round((newAmount * sum) / 100);

        if (isAmount) {
            let calculatedPercent = newAmount
                ? ((newAmount / sum) * 100).toFixed(2)
                : 0;
            setTaxCharges((pre: any) => ({
                ...pre,
                [`${type}Amt`]: newAmount,
                [type]: calculatedPercent,
            }));
        } else {
            setTaxCharges((pre: any) => ({
                ...pre,
                [type]: newAmount,
                [`${type}Amt`]: calculatedAmt,
            }));
        }
    };

    const handleTDSChange = (value: any, isAmount = false) =>
        handleInputChange(value, isAmount, "tds", taxAmtSum, netAmtSum);
    const handleRdChange = (value: any, isAmount = false) =>
        handleInputChange(value, isAmount, "rd", taxAmtSum, netAmtSum);
    const handleCDChange = (value: any, isAmount = false) =>
        handleInputChange(value, isAmount, "cd", taxAmtSum, netAmtSum);
    const handleOtherChange = (value: any, isAmount = false) =>
        handleInputChange(value, isAmount, "other", taxAmtSum, netAmtSum);

    const handleOpen = () => {
        setEditData(null);
        setIsEditMode(false);
        setIsModalVisible(true);
    };
    const handleClose = () => {
        setEditData(null);
        setIsEditMode(false);
        setIsModalVisible(false);
    }

    const handleDelete = (id: any) => {
        const updatedDataA = chequeData.filter((item: any) => item.id !== id);
        const updatedDataB = advanceData.filter((item: any) => item.id !== id);
        setChequeData(updatedDataA);
        setAdvanceData(updatedDataB);
    };

    const handleEdit = (data: any) => {
        setEditData(data);
        setIsEditMode(true);
        setIsModalVisible(true);
      };

    const PaymentColumns = [
        {
            title: "Type",
            dataIndex: "paymentType",
            key: "paymentType",
        },
        {
            title: "NEFT NO/Cheque No",
            dataIndex: "transactionId",
            key: "transactionId",
        },
        {
            title: "Date",
            dataIndex: "date",
            key: "date",
            render: (text: any) => dayjs(text).format("DD-MM-YYYY"),
        },
        {
            title: "Amount",
            dataIndex: "amount",
            key: "amount",
            className: "widthChange",
        },
        {
            title: "",
            key: "action",
            render: (_text: any, record: any) => (
                <span className="flex justify-center gap-4">
                    {record.type !== "advancePaid" && (
                        <EditOutlined
                            className="text-blue-500 cursor-pointer"
                            onClick={() => handleEdit(record)}
                        />
                    )}
                    <DeleteOutlined
                        className="text-red-500 cursor-pointer"
                        onClick={() => handleDelete(record.id)}
                    />
                </span>
            ),
        },
    ];

    const totalTaxValue =
        Number(taxCharges.tdsAmt) +
        Number(taxCharges.cdAmt) +
        Number(taxCharges.rdAmt) +
        Number(taxCharges.otherAmt);

    const totalChequesAmount = chequeData.reduce((acc: any, ob: any) => {
        return acc + Number(ob.amount);
    }, 0);

    const totalAdvanceAmount = advanceData.reduce((acc: any, ob: any) =>{
        return acc + Number(ob.amount);
    }, 0);

    const showRoundoffHandler = () => {
        const roundedValue = Math.round(
            +netAmtSum - (+totalChequesAmount + +totalTaxValue + +totalAdvanceAmount),
        );
        setRoundOffAmount(roundedValue.toString());
    };

    useEffect(() => {
        if (roundOffAmount !== "") {
            if (+roundOffAmount > -5) {
                if (netAmtSum / 100 < 300) {
                    if (netAmtSum / 100 > +roundOffAmount) {
                        setButtonShower(false);
                    }
                } else if (netAmtSum / 100 > 300) {
                    if (300 > +roundOffAmount) {
                        setButtonShower(false);
                    }
                }
            } else {
                showErrorMessage("RoundOff cannot be negative amount");
            }
        }
    }, [roundOffAmount, netAmtSum]);

    const handleSelectChangeParty = (selectedValues: any): void => {
        if (selectedValues !== undefined) {
            setPartyId(selectedValues);
            dispatch(fetchPendingSaleListByLedgerId(selectedValues) as any);
        } else {
            setData({});
        }
    };

    const handleSubmit = () => {
        if (+taxCharges.otherAmt !== 0 || +taxCharges.rdAmt !== 0) {
            if (remarks.length === 0) {
                showErrorMessage("Remark Required!");
                return;
            }
        }
        const paymentData = chequeData.map((item: any) => {
            return {
                receivingDate: item.date,
                typeNo: item.transactionId,
                type: item.paymentType,
                amt: item.amount,
            };
        });
        const advancedPaymentData = advanceData.map((item: any) => item.id);

        const dataFormatted = {
            totalNetAmt: netAmtSum,
            totalTaxAmt: taxAmtSum,
            billPaid: totalChequesAmount,
            billAmt: netAmtSum,
            tdsAmt: taxCharges.tdsAmt || 0,
            cdAmt: taxCharges.cdAmt || 0,
            rdAmt: taxCharges.rdAmt || 0,
            otherAmt: taxCharges.otherAmt || 0,
            roundOff: Number(roundOffAmount),
            remark: remarks,
            paymentData,
            partyId,
            invoices: selectedBills,
            advancePayment: advancedPaymentData,
        };
        dispatch(postInvoicePayments(dataFormatted) as any);
    };



    return (
        <div className="p-3 m-3 bg-white rounded-lg">
            <Form form={form} layout="vertical">
                <Row gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
                    <Col xs={24} sm={8} md={6} lg={6}>
                        <Form.Item
                            label="Party"
                            required
                            name="partyId"
                            rules={[
                                {
                                    required: true,
                                    message: "Please Select a party!",
                                },
                            ]}
                        >
                            <Select
                                showSearch
                                allowClear
                                className="w-full"
                                placeholder="Select an option"
                                optionFilterProp="children"
                                filterOption={(input: string, option: any) => {
                                    const partyName =
                                        option.partyName !== ""
                                            ? option.partyName.toString().toLowerCase()
                                            : "";
                                    const partyCode =
                                        option.title !== ""
                                            ? option.title.toString().toLowerCase()
                                            : "";

                                    const searchInput = input.toLowerCase();

                                    return (
                                        partyName.includes(searchInput) ||
                                        partyCode.includes(searchInput)
                                    );
                                }}
                                onChange={handleSelectChangeParty}
                            >
                                {partyNameData.map((option: any) => (
                                    <Option
                                        key={option.id}
                                        value={option.id}
                                        title={option.partyCode}
                                        partyName={option.partyName}
                                    >
                                        <div className="flex justify-between">
                                            <span className="text-left">
                                                {option.partyName}
                                            </span>
                                            <span className="text-right">
                                                {option.partyCode}
                                            </span>
                                        </div>
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                </Row>
            </Form>
            <Row gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
                <Col xs={24} sm={24} md={12} lg={12}>
                    {Object.keys(data).map((key) => (
                        <div
                            key={key}
                            className="bg-white p-3 mb-3 cursor-pointer shadow rounded-md"
                        >
                            <div className="flex justify-between" onClick={() => handleCardClick(key)}>
                                <div>
                                    <h3 className="font-bold text-xl ">
                                        {" "}
                                        ₹{data[key].amt}
                                    </h3>
                                    <div>
                                        <p className="">
                                            {key} | Count: {data[key].count}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div>
                                {activeCard === key && (
                                    <div className="mt-2 rounded-md overflow-hidden border border-solid border-gray-400">
                                        <table className="min-w-full border-collapse">
                                            <thead>
                                                <tr>
                                                    <th className="p-2 bg-[#fafafa] border-b border-solid border-l-0 border-r border-t-0 border-gray-400">
                                                        Date
                                                    </th>
                                                    <th className="p-2 bg-[#fafafa] border-b border-solid border-l-0 border-r border-t-0 border-gray-400">
                                                        Invoice No
                                                    </th>
                                                    <th className="p-2 bg-[#fafafa] border-b border-solid border-l-0 border-r border-t-0 border-gray-400">
                                                        Net Amount
                                                    </th>
                                                    <th className="p-2 bg-[#fafafa] border-b border-solid border-l-0 border-r-0 border-t-0 border-gray-400">
                                                        <input
                                                            type="checkbox"
                                                            checked={data[key].pendingInvoiceBills.every((invoice: any) => selectedBills.includes(invoice.invoiceNo))}
                                                            onClick={() =>
                                                                handleSelectAll(data[key].pendingInvoiceBills)
                                                            }
                                                        />
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {data[key].pendingInvoiceBills.map((invoice: any) => (
                                                    <tr key={invoice.invoiceNo}>
                                                        <td className="p-2 text-center border-t border-solid border-l-0 border-r border-b-0 border-gray-400">
                                                            {dayjs(invoice.date, "YYYY-MM-DD").format("DD-MM-YYYY")}
                                                        </td>
                                                        <td className="p-2 text-center border-t border-solid border-l-0 border-r border-b-0 border-gray-400">
                                                            {invoice.invoiceNo}
                                                        </td>
                                                        <td className="p-2 text-center border-t border-solid border-l-0 border-r border-b-0 border-gray-400">
                                                            {invoice.netAmt}
                                                        </td>
                                                        <td className="p-2 text-center border-t border-solid border-l-0 border-r-0 border-b-0 border-gray-400">
                                                            <input
                                                                type="checkbox"
                                                                checked={selectedBills.includes(invoice.invoiceNo)}
                                                                onChange={() => {
                                                                    handleBillSelect(invoice.invoiceNo, invoice);
                                                                }}
                                                            />
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>


                                )}
                            </div>
                        </div>
                    ))}
                </Col>

                {isDivShow ? (
                    <Col xs={24} sm={24} md={12} lg={12}>
                        <div className="flex justify-between items-center w-full">
                            <span className="text-md">Total:</span>
                            <div className="flex items-center text-lg font-semibold w-[70%] px-4">
                                <span className="w-1/2 text-2xl">Net Amt: {netAmtSum}</span>
                                <span className="w-1/2 text-2xl">Tax Amt: {taxAmtSum}</span>
                            </div>
                            <Button type="primary" onClick={handleOpen} className="p-2">
                                Open Payment Modal
                            </Button>
                        </div>

                        <Table
                            columns={PaymentColumns}
                            dataSource={[...chequeData, ...advanceData]}
                            pagination={false}
                            className="mt-2 mb-5"
                            bordered
                        />

                        <div className="tax-input-section bg-white shadow-md rounded-md mb-3 p-2">
                            <Row gutter={16} className="items-center">
                                <Col span={8}>
                                    <p>TDS</p>
                                </Col>
                                <Col span={8}>
                                    <Input
                                        type="number"
                                        placeholder="%"
                                        value={taxCharges.tds}
                                        onChange={(e) =>
                                            handleTDSChange(e.target.value)
                                        }
                                    />
                                </Col>
                                <Col span={8}>
                                    <Input
                                        type="number"
                                        placeholder="Amount"
                                        value={taxCharges.tdsAmt}
                                        onChange={(e) =>
                                            handleTDSChange(
                                                e.target.value,
                                                true,
                                            )
                                        }
                                    />
                                </Col>
                            </Row>
                            <Row gutter={16} className="mt-3 items-center">
                                <Col span={8}>
                                    <p>CD</p>
                                </Col>
                                <Col span={8}>
                                    <Input
                                        type="number"
                                        placeholder="%"
                                        value={taxCharges.cd}
                                        onChange={(e) =>
                                            handleCDChange(e.target.value)
                                        }
                                    />
                                </Col>
                                <Col span={8}>
                                    <Input
                                        type="number"
                                        placeholder="Amount"
                                        value={taxCharges.cdAmt}
                                        onChange={(e) =>
                                            handleCDChange(e.target.value, true)
                                        }
                                    />
                                </Col>
                            </Row>
                        </div>

                        <div className="tax-input-section bg-white shadow-md rounded-md p-2">
                            <Row gutter={16} className="items-center">
                                <Col span={8}>
                                    <p>RD</p>
                                </Col>
                                <Col span={8}>
                                    <Input
                                        type="number"
                                        placeholder="%"
                                        value={taxCharges.rd}
                                        onChange={(e) =>
                                            handleRdChange(e.target.value)
                                        }
                                    />
                                </Col>
                                <Col span={8}>
                                    <Input
                                        type="number"
                                        placeholder="Amount"
                                        value={taxCharges.rdAmt}
                                        onChange={(e) =>
                                            handleRdChange(e.target.value, true)
                                        }
                                    />
                                </Col>
                            </Row>
                            <Row gutter={16} className="mt-3 items-center">
                                <Col span={8}>
                                    <p>other</p>
                                </Col>
                                <Col span={8}>
                                    <Input
                                        type="number"
                                        placeholder="%"
                                        value={taxCharges.other}
                                        onChange={(e) =>
                                            handleOtherChange(e.target.value)
                                        }
                                    />
                                </Col>
                                <Col span={8}>
                                    <Input
                                        type="number"
                                        placeholder="Amount"
                                        value={taxCharges.otherAmt}
                                        onChange={(e) =>
                                            handleOtherChange(
                                                e.target.value,
                                                true,
                                            )
                                        }
                                    />
                                </Col>
                            </Row>
                        </div>

                        <div className="mt-5 text-center">
                            <Input.TextArea
                                rows={4}
                                placeholder="Remarks :"
                                onChange={(e: any) =>
                                    setRemarks(e.target.value)
                                }
                            />
                        </div>

                        <div className="flex justify-between items-center w-full">
                            <div className="mt-2 flex justify-start items-center w-3/4 gap-8">
                                <label className="flex items-center text-lg font-semibold">
                                    Round off{" "}
                                    <RedoOutlined
                                        className="ml-4 text-lg border-solid bg-black text-white p-2"
                                        onClick={showRoundoffHandler}
                                    />
                                </label>
                                <p className="flex border border-gray-300 p-2 bg-primary text-white rounded w-52">
                                    {+roundOffAmount < 0 || +roundOffAmount >= 0
                                        ? `₹ ${roundOffAmount}`
                                        : "..."}
                                </p>
                            </div>
                            <div className="mt-2 text-end w-1/4">
                                <Button
                                    onClick={handleSubmit}
                                    disabled={buttonShower}
                                    className={`w-[100px] py-2 px-3 bg-primary text-white`}
                                >
                                    Submit
                                </Button>
                            </div>
                        </div>
                    </Col>
                ) : (
                    <></>
                )}

                {isModalVisible && (
                    <PaymentReceivedPage
                        isModalVisible={isModalVisible}
                        partyId={partyId}
                        handleClose={handleClose}
                        setChequeData={setChequeData}
                        setAdvanceData={setAdvanceData}
                        isEditMode={isEditMode}
                        editData={editData}
                        advanceData={advanceData}
                    />
                )}
            </Row>
        </div>
    );
};

export default InvoicePayment;
