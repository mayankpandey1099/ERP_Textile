import { useEffect } from "react";
import { Form, Input, Select, Button, Row, Col, DatePicker, App as AntdApp } from "antd";
import { useAppSelector, useAppDispatch } from "../../../redux/hooks";
import { clearSuccessMessage, getDepartmentDataAsync, postExpenseDataAsync } from "../slice";
import dayjs from "dayjs";

const { Option } = Select;

const ExpenseForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const { departmentData, isData, successMessage, errors } = useAppSelector((state: any) => state.account);
  const { notification } = AntdApp.useApp(); 
  const [expenseForm] = Form.useForm();

  const onFinish = (values: any) => {
    const data: any = {
      ...values,
      date: dayjs(values.date).format("YYYY-MM-DD"),
      amount: Number(values.amount),
    };
    dispatch(postExpenseDataAsync(data));
  };

  const handleChange = (e: any) => {
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("file", file);
  };

  useEffect(() => {
    dispatch(getDepartmentDataAsync());
   }, [dispatch]);

   useEffect(() => {
    if (isData !== null && isData !== false) {
      expenseForm.resetFields();
    }
  }, [isData]);

  useEffect(() =>{
    if(successMessage){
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
    if(errors){
      notification.error({
        message: "Error",
        description: errors,
        placement: "topRight", 
        duration: 2
      });
    }
  }, [errors]);

  return (
    <div>
      <Form layout="vertical" form={expenseForm} onFinish={onFinish}>
        <Row gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }} align="bottom">
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Date" name="date" rules={[{ required: true, message: "Please select a date!" }]}>
              <DatePicker className="w-full" />
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Department" name="departmentId" rules={[{ required: true, message: "Please select a department!" }]}>
              <Select showSearch placeholder="Choose a department">
                {departmentData.map((option: any) => (
                  <Option key={option.id} value={option.id}>
                    {option.name}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Amount" name="amount" rules={[{ required: true, message: "Please enter amount!" }]}>
              <Input type="number" placeholder="Enter Amount" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Bill (Photo)" name="billPhoto">
            <Input
              type="file"
              onChange={(e) => {
                handleChange(e);
              }} 
            />
          </Form.Item>
          </Col>
        </Row>
        <Button type="primary" htmlType="submit">Save</Button>
      </Form>
    </div>
  );
};

export default ExpenseForm;
