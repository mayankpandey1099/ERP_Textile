import { useState, useEffect } from "react";
import {
  Form,
  Input,
  Select,
  Button,
  Row,
  Col,
  DatePicker,
  Space,
  Modal,
  App as AntdApp 
} from "antd";
import { AiOutlinePlus } from "react-icons/ai";
import { useAppSelector, useAppDispatch } from "../../../redux/hooks";
import { clearSuccessMessage, getBankDataAsync, postBankDataAsync, postBankEntryView } from "../slice";
import dayjs from "dayjs";

const { Option } = Select;

const BankEntryForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const { bankData, data, isData, successMessage, bankError, errors } = useAppSelector((state: any) => state.account);
  const { notification } = AntdApp.useApp(); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [entryForm] = Form.useForm();
  const [bankForm] = Form.useForm();

  useEffect(() =>{
    if(successMessage != ""){
      notification.success({
        message: "Success",
        description: successMessage,
        placement: "topRight",
        duration: 2
      });
      dispatch(clearSuccessMessage());
    }
  }, [successMessage]);

  useEffect(() => {
    if(bankError){
      notification.error({
        message: "Error",
        description: bankError,
        placement: "topRight", 
        duration: 2
      });
    }else if(errors){
      notification.error({
        message: "Error",
        description: errors,
        placement: "topRight",
      });
    }
  }, [bankError, errors]);

  useEffect(() => {
    dispatch(getBankDataAsync());
  }, [dispatch]);

  const onFinish = (values: any) => {
    const entrydata: any = {
      ...values,
      date: dayjs(values.date).format("YYYY-MM-DD"),
      debit: Number(values.debit),
      credit: Number(values.credit),
      balance: Number(values.balance),
    };
    dispatch(postBankEntryView(entrydata));
  };

  const handleBankSubmit = (values: any) => {
    const bankdata : any = values;
    dispatch(postBankDataAsync(bankdata));
  };

  const handleChange = (e: any) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("file", file);
  };

  useEffect(() => {
    if (data !== null && data !== false) {
      bankForm.resetFields();
      setIsModalOpen(false);
    }
  }, [data]);

  useEffect(() => {
      if (isData !== null && isData !== false) {
        entryForm.resetFields();
      }
    }, [isData]);

  return (
    <div>
      <Form
        layout="vertical"
        form={entryForm}
        onFinish={onFinish}
        initialValues={{
          date: null,
          billNo: null,
          chequeNo: null,
          costCenter: null,
          bankAccountId: null,
          type: null,
          debit: null,
          credit: null,
          balance: null,
        }}
      >
        <Row gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }} align="bottom">
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Bank"
              name="bankAccountId"
              rules={[{ required: true }]}
            >
              <Select
                showSearch
                placeholder="Choose your Bank"
                dropdownRender={(menu) => (
                  <div>
                    {menu}
                    <div
                      onClick={() => setIsModalOpen(true)}
                      className="flex items-center justify-center px-4 py-2 cursor-pointer text-blue-500 border-t border-gray-300 hover:bg-gray-100"
                    >
                      <AiOutlinePlus className="mr-2" /> Add Bank
                    </div>
                  </div>
                )}
              >
                {bankData.map((option: any) => (
                  <Option key={option.id} value={option.id}>
                    {option.bankName}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>

          {/* Other Form Fields */}
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Date"
              name="date"
              rules={[{ required: true, message: "Please select a date!" }]}
            >
              <DatePicker className="w-full" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Particulars" name="particulars">
              <Input placeholder="Particulars" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Vch/Bill No" name="billNo">
              <Input placeholder="Bill No" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Cheque No" name="chequeNo">
              <Input placeholder="Cheque No" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Cost Center" name="costCenter">
              <Input placeholder="Cost Center" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Type"
              name="type"
              rules={[{ required: true, message: "Please select a type!" }]}
            >
              <Select placeholder="Select type">
                <Option value="opening">OPENING</Option>
                <Option value="bankrec">BANK REC</Option>
                <Option value="bankpay">BANK PAY</Option>
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Debit" name="debit">
              <Input type="number" placeholder="Debit" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Credit" name="credit">
              <Input type="number" placeholder="Credit" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Balance" name="balance">
              <Input type="number" prefix="₹" placeholder="Balance" />
            </Form.Item>
          </Col>
        </Row>

        {/* Buttons */}
        <Space wrap className="btn-group">
          <Button type="primary" htmlType="submit">
            Save
          </Button>
          <Button>Cancel</Button>
        </Space>
      </Form>

      {/* Add Bank Modal */}
      <Modal
        title="Add Bank Details"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={[
          <Button key="cancel" onClick={() => setIsModalOpen(false)}>
            Cancel
          </Button>,
          <Button key="submit" type="primary" onClick={() => bankForm.submit()}>
            Submit
          </Button>,
        ]}
      >
        <Form form={bankForm} layout="vertical" onFinish={handleBankSubmit}>
          <Form.Item
            label="Bank Name"
            name="bankName"
            rules={[{ required: true, message: "Please enter bank name" }]}
          >
            <Input placeholder="Enter Bank Name" />
          </Form.Item>

          <Form.Item
            label="Account No"
            name="accountNo"
            rules={[{ required: true, message: "Please enter account number" }]}
          >
            <Input placeholder="Enter Account Number" />
          </Form.Item>

          <Form.Item
            label="IFSC Code"
            name="ifsc"
            rules={[{ required: true, message: "Please enter IFSC code" }]}
          >
            <Input placeholder="Enter IFSC Code" />
          </Form.Item>

          <Form.Item
            label="Branch Name"
            name="branch"
            rules={[{ required: true, message: "Please enter branch name" }]}
          >
            <Input placeholder="Enter Branch Name" />
          </Form.Item>

          <Form.Item
            label="Pan Card"
            name="panCard"
            rules={[{ required: true, message: "Please enter PAN Card" }]}
          >
            <Input placeholder="Enter PAN Card" />
          </Form.Item>

          <Form.Item label="Passbook Photo" name="passBookPhoto">
            <Input
              type="file"
              onChange={(e) => {
                handleChange(e);
              }} 
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default BankEntryForm;