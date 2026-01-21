import React, { useEffect } from "react";
import { Form, Input, Row, Col, Button, Space } from "antd";

import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { postQualityCategoryAsync } from "./QualityCategoryAction";

const QualityCategory: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();

  const { data, isLoading } = useAppSelector(
    (state: any) => state.qualityCategory
  );

  useEffect(() => {
    if (data !== null && data !== false) {
      form.resetFields();
    }
  }, [data]);

  const onFinish = (values: any): void => {
    try {
      dispatch(postQualityCategoryAsync(values));
    } catch (error) {
      console.error("API call failed:", error);
    }
  };

  return (
    <div >
      <Form layout="vertical" form={form} onFinish={onFinish}>
        <Row
          gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Quality Name"
              required
              name="qualityName"
              rules={[
                { required: true, message: "Please input a quality name!" },
              ]}
            >
              <Input
                placeholder="Quality Name"
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Rate"
              required
              name="rate"
              rules={[{ required: true, message: "Please input rate!" }]}
            >
              <Input
                type="number"
                placeholder="Rate"
              />
            </Form.Item>
          </Col>
        </Row>
        <Space wrap className="btn-group">
          <Button type="primary" htmlType="submit" disabled={isLoading}>
            Save
          </Button>
          <Button>Cancel</Button>
        </Space>
      </Form>
    </div>
  );
};

export default QualityCategory;
