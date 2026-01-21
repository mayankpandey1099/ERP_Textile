import React, { useState, useEffect } from "react";
import { Select, Form, Input, Button, DatePicker, Modal, Checkbox, Table } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { fetchAdvancePaymentByPartyIdAsync } from "./slice";
import { RootState } from "../../redux/store";
import dayjs from "dayjs"; 
import { ApiStatus } from "../jetSequence/slice";

const { Option } = Select;

interface FormValues {
  date: any;
  transactionId?: string;
  amount: number;
}

const PaymentReceivedPage: React.FC<any> = ({
  isModalVisible,
  partyId,
  handleClose,
  setChequeData,
  setAdvanceData,
  isEditMode = false,
  editData,
  advanceData
}) => {
  const [paymentType, setPaymentType] = useState<string | null>(null);
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const [selectedRows, setSelectedRows] = useState<any[]>([]);
  const { advancePaid } = useAppSelector((state: RootState) => state.salesPayment);

  useEffect(() => {
    if (isEditMode && editData) {
      setPaymentType(editData.paymentType);
      form.setFieldsValue({
        date: editData.date ? dayjs(editData.date) : null,
        transactionId: editData.transactionId,
        amount: editData.amount,
      });
      if (editData.paymentType === "advance" && editData.advanceData) {
        setSelectedRows(advancePaid?.data.filter((row: any) => editData.advanceData.includes(row.id)) || []);
      }
    } else {
      form.resetFields();
      setPaymentType(null);
      setSelectedRows(advanceData?.filter((row: any) => row.type === "advancePaid") ?? []);
    }
  }, [isEditMode, editData, form]);

  const handleTypeChange = (value: string) => {
    setPaymentType(value);
    if (value === "advance") {
      dispatch(fetchAdvancePaymentByPartyIdAsync(partyId) as any);
    }
  };

  const handleAdd = () => {
    const values = form.getFieldsValue();
    const newData = {
      id: isEditMode ? editData.id : Date.now(), 
      paymentType,
      ...values,
      advanceData: selectedRows.map(row => row.id),
    };

    setChequeData((prev: any[]) => {
      if (isEditMode) {
        return prev.map(item => (item.id === editData.id ? newData : item));
      }
      return [...prev, newData];
    });

    form.resetFields();
    setPaymentType(null);
    setSelectedRows([]);
  };

  const handleSubmit = (values: FormValues) => {
    const newData = {
      id: isEditMode ? editData.id : Date.now(), 
      paymentType,
      ...values,
    };

    setChequeData((prev: any[]) => {
      if (isEditMode) {
        return prev.map(item => (item.id === editData.id ? newData : item));
      }
      return [...prev, newData];
    });

    form.resetFields();
    setPaymentType(null);
    handleClose();
  };

  const handleAdvanceSubmit = () => {
    const paymentData = selectedRows.map((item: any) => {
      return {
        id: item.id,
        date: item.paymentDate,
        transactionId: item.typeNo,
        paymentType: item.type,
        amount: item.amt,
        type: "advancePaid"
      };
    });
    setAdvanceData(paymentData);
    handleClose();
  };

  const handleCheckboxChange = (e: any, record: any) => {
    if (e.target.checked) {
      setSelectedRows((prev) => [...prev, record]);
    } else {
      setSelectedRows((prev) => prev.filter((row) => row.id !== record.id));
    }
  };

  const columns = [
    {
      title: "Transaction ID",
      dataIndex: "typeNo",
      key: "transactionId",
    },
    {
      title: "Date",
      dataIndex: "paymentDate",
      key: "receivingDate",
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "paymentType",
    },
    {
      title: "Amount",
      dataIndex: "amt",
      key: "amount",
    },
    {
      title: "Select",
      key: "select",
      render: (_text: any, record: any) => (
        <Checkbox
          checked={selectedRows.some(row => row.id === record.id)}
          onChange={(e) => handleCheckboxChange(e, record)}
        />
      ),
    },
  ];

  const renderPaymentModule = () => {
    if (paymentType === "cash") {
      return (
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label="Date"
            name="date"
            className="mb-3"
            rules={[{ required: true, message: "Please select a date!" }]}
          >
            <DatePicker className="w-full" format="DD-MM-YYYY" />
          </Form.Item>

          <Form.Item
            label="Amount"
            name="amount"
            rules={[{ required: true, message: "Please enter the amount!" }]}
          >
            <Input type="number" />
          </Form.Item>

          <div className="flex justify-between items-center mt-4">
            <Button type="primary" htmlType="submit">
              Done
            </Button>
            {!isEditMode && (
              <Button onClick={handleAdd} className="rounded-full bg-primary h-9 w-9">
                <PlusOutlined className="text-white hover:text-primary" />
              </Button>
            )}
          </div>
        </Form>
      );
    }
    if (paymentType === "cheque" || paymentType === "bank") {
      return (
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            label="Date"
            name="date"
            className="mb-3"
            rules={[{ required: true, message: "Please select a date!" }]}
          >
            <DatePicker className="w-full" format="DD-MM-YYYY" />
          </Form.Item>

          {(paymentType === "cheque" || paymentType === "bank") && (
            <Form.Item
              label={paymentType === "cheque" ? "Cheque No" : "NEFT No"}
              name="transactionId"
              className="w-full mb-3"
              rules={[{ required: true, message: "Please enter a transaction number!" }]}
            >
              <Input />
            </Form.Item>
          )}

          <Form.Item
            label="Amount"
            name="amount"
            rules={[{ required: true, message: "Please enter the amount!" }]}
          >
            <Input type="number" />
          </Form.Item>

          <div className="flex justify-between items-center mt-4">
            <Button type="primary" htmlType="submit">
              Done
            </Button>
            {!isEditMode && (
              <Button onClick={handleAdd} className="rounded-full bg-primary h-9 w-9">
                <PlusOutlined className="text-white hover:text-primary" />
              </Button>
            )}
          </div>
        </Form>
      );
    }
    if (paymentType === "advance") {
      return (
        <Form form={form} layout="vertical" onFinish={handleAdvanceSubmit}>
          {advancePaid.status === ApiStatus.loading ? (
            <div>Loading advance payments...</div>
          ) : (
            <Table
              columns={columns}
              dataSource={advancePaid?.data || []}
              rowKey="id"
              pagination={false}
            />
          )}
          <div className="flex justify-between items-center mt-4">
            <Button type="primary" htmlType="submit">
              Done
            </Button>
          </div>
        </Form>
      );
    }
    return null;
  };

  return (
    <Modal
      open={isModalVisible}
      onCancel={handleClose}
      footer={null}
      width={500}
      title={
        <div className="flex justify-between mb-3">
          <h2 className="text-lg">{isEditMode ? "Edit Payment" : "Payment Modal"}</h2>
        </div>
      }
    >
      <div>
        {!isEditMode && (
          <Select
            className="w-full mb-3"
            placeholder="Select Payment Type"
            onChange={handleTypeChange}
            value={paymentType}
          >
            <Option value="advance">Advance</Option>
            <Option value="cash">Cash</Option>
            <Option value="cheque">Cheque</Option>
            <Option value="bank">Bank Transfer</Option>
          </Select>
        )}
        {isEditMode && paymentType && (
          <div className="mb-3">
            <label className="block text-sm font-medium">Payment Type</label>
            <Input value={paymentType} disabled />
          </div>
        )}
        {renderPaymentModule()}
      </div>
    </Modal>
  );
};

export default PaymentReceivedPage;