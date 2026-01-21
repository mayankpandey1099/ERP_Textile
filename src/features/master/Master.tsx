import React, { useEffect } from "react";
import { Form, Input, Row, Col, Button, Space } from "antd";
import { createMasterAsync } from "./MasterAction";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
const { TextArea } = Input;

const Master: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const { createLoading, masterData } = useAppSelector(
    (state: any) => state.master
  );

  useEffect(() => {
    if (masterData !== null && masterData !== false) {
      form.resetFields();
    }
  }, [masterData]);

  const onFinish = (values: any): void => {
    try {
      dispatch(createMasterAsync(values));
    } catch (error) {
      console.error("API call failed:", error);
    }
  };

  const handleInputEnter = (e: any): void => {
    e.preventDefault();
  };

  return (
    <div>
      <Form layout="vertical" form={form} onFinish={onFinish}>
        <Row
          gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Master Name"
              required
              name="masterName"
              rules={[{ required: true, message: "Please input a Master Name!" }]}
            >
              <Input
                placeholder="Master Name"
                onPressEnter={handleInputEnter}
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={4}>
            <Form.Item
              label="Master Code"
              required
              name="masterCode"
              rules={[{ required: true, message: "Please input a Master Code!" }]}
            >
              <Input
                type="number"
                placeholder="Master Code"
                onPressEnter={handleInputEnter}
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={6}>
            <Form.Item
              label="Color Code"
              required
              name="colorCode"
              rules={[{ required: true, message: "Please input a Color Code!" }]}
            >
              <Input
                type="number"
                placeholder="Color Code"
                onPressEnter={handleInputEnter}
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={6}>
            <Form.Item
              label="Commission"
              required
              name="commission"
              rules={[
                { required: true, message: "Please input a Commission!" },
              ]}
            >
              <Input
                type="number"
                placeholder="Commission"
                onPressEnter={handleInputEnter}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="T & C"
              required
              name="tc"
              rules={[
                { required: true, message: "Please input a T&C" },
              ]}
            >
             <TextArea
                placeholder="T & C"
                onPressEnter={handleInputEnter}
                autoSize={{ minRows: 2, maxRows: 2 }}
              />
            </Form.Item>
          </Col>
        </Row>

        <div
          className="my-5 mt-2 mb-5"
        ></div>
        <Space wrap className="btn-group">
          <Button type="primary" htmlType="submit" disabled={createLoading}>
            Save
          </Button>
          <Button>Cancel</Button>
        </Space>
      </Form>
    </div>
  );
};

export default Master;
