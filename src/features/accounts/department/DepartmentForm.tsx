import { Form, Input, Button, Row, Col, Space, App as AntdApp } from "antd";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { clearSuccessMessage, postDepartmentDataAsync } from "../slice";
import { useEffect } from "react";

const DepartmentForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isData, errors, successMessage } =  useAppSelector((state: any) => state.account);
  const { notification } = AntdApp.useApp();
  const [departmentForm] = Form.useForm();

  const onFinish = (values: any) => {
    dispatch(postDepartmentDataAsync(values));
  };

  useEffect(() => {
        if (isData !== null && isData !== false) {
          departmentForm.resetFields();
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
    }
    dispatch(clearSuccessMessage());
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
      <Form
        layout="vertical"
        form={departmentForm}
        onFinish={onFinish}
        initialValues={{
          departmentName: "",
          departmentCode: "",
          description: "",
        }}
      >
        <Row gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }} align="bottom">
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Department Name"
              name="name"
              rules={[{ required: true, message: "Please enter department name!" }]}
            >
              <Input placeholder="Enter Department Name" />
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Working Hours"
              name="workingHours"
              rules={[{ required: true, message: "Please enter department code!" }]}
            >
              <Input placeholder="Enter Department Code" />
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Description (Optional)" name="description">
              <Input.TextArea placeholder="Enter Description" />
            </Form.Item>
          </Col>
        </Row>

        <Space wrap className="btn-group">
          <Button type="primary" htmlType="submit">
            Save
          </Button>
          <Button onClick={() => departmentForm.resetFields()}>Cancel</Button>
        </Space>
      </Form>
    </div>
  );
};

export default DepartmentForm;
