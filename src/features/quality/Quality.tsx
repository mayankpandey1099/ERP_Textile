import React, { useEffect } from "react";
import { Form, Input, Row, Col, Button, Space, Select } from "antd";

import { useAppDispatch, useAppSelector } from "../../redux/hooks";

import { getPartyNameAsync, getQualityCategoryNameAsync, postQualityAsync } from "./QualityAction";
import { getMasterAsync } from "../party/PartyAction";

const { Option } = Select;

const Quality: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();

  const initialValues = {
    hsn: 998821,
  };

  const { data, isLoading, partyNameData, qualityCategoryData } =
    useAppSelector((state: any) => state.quality);
  const { masterData } = useAppSelector((state: any) => state.party);
  const qualityCategory = useAppSelector((state: any) => state.qualityCategory);
  

  useEffect(() => {
    if (data !== null && data !== false) {
      form.resetFields();
    }
  }, [data]);

  useEffect(() => {
    dispatch(getMasterAsync());
    dispatch(getPartyNameAsync());
    dispatch(getQualityCategoryNameAsync());
  }, [qualityCategory.data]);

  const onFinish = (values: any): void => {
    try {
      dispatch(postQualityAsync(values));
    } catch (error) {
      console.error("API call failed:", error);
    }
  };

  const handleSelectChange = (selectedValues: any): void => {
    const selectedOptions = qualityCategoryData.filter(
      (option: any) => selectedValues === option.id,
    );
    form.setFieldsValue({
      rate: selectedOptions[0].rate,
    });
  };

  return (
    <div>
       <Form
        layout="vertical"
        form={form}
        onFinish={onFinish}
        initialValues={initialValues}
      >
        <Row
          gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }} >
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Party Name"
              required
              name="partyId"
              rules={[
                { required: true, message: "Please select a party name" },
              ]}
            >
              <Select
                showSearch
                allowClear
                autoClearSearchValue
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
                  return (
                    (typeof partyName === "string" &&
                      partyName.includes(input.toLowerCase())) ||
                    (typeof partyCode === "string" &&
                      partyCode.includes(input.toLowerCase()))
                  );
                }}
              >
                {partyNameData.map((option: any) => (
                  <Option
                    key={option.id}
                    value={option.id}
                    title={option.partyCode}
                    partyName={option.partyName}
                  >
                    <div
                      className="flex justify-between"
                    >
                      <span>{option.partyName}</span>
                      <span>{option.partyCode}</span>
                    </div>
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Quality Category Name"
              required
              name="qualityCategoryId"
              rules={[
                {
                  required: true,
                  message: "Please select a quality category name",
                },
              ]}
            >
              <Select
                showSearch
                placeholder="Select an option"
                optionFilterProp="children"
                filterOption={(input: any, option: any) =>
                  option.children.toLowerCase().indexOf(input.toLowerCase()) >=
                  0
                }
                onChange={handleSelectChange}
              >
                {qualityCategoryData.map((option: any) => (
                  <Option key={option.id} value={option.id}>
                    {option.qualityName}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Master Name"
              required
              name="masterDataId"
              rules={[
                { required: true, message: "Please select a master name" },
              ]}
            >
              <Select
                showSearch
                placeholder="Select an option"
                optionFilterProp="children"
                filterOption={(input: any, option: any) =>
                  option.children.toLowerCase().indexOf(input.toLowerCase()) >=
                  0
                }
              >
                {masterData.map((option: any) => (
                  <Option key={option.id} value={option.id}>
                    {option.masterName}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Quality Code"
              required
              name="qualityCode"
              rules={[
                { required: true, message: "Please input a quality code!" },
              ]}
            >
              <Input
                placeholder="Quality Code"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="R GSM"
              required
              name="r_gsm"
              rules={[
                { required: true, message: "Please input a party R GSM!" },
              ]}
            >
              <Input
                type="number"
                placeholder="R GSM"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="R width"
              required
              name="r_width"
              rules={[{ required: true, message: "Please input a r width!" }]}
            >
              <Input
                type="number"
                placeholder="R width"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="In ward Unit"
              required
              name="inwardUnit"
              rules={[
                { required: true, message: "Please input a in ward unit!" },
              ]}
            >
              <Select
                placeholder="Select an option"
                optionFilterProp="children"
              >
                <Option key="1" value="meter">
                  METER
                </Option>
                <Option key="2" value="weight">
                  WEIGHT
                </Option>
              </Select>
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Billing Unit"
              required
              name="billingUnit"
              rules={[
                { required: true, message: "Please input a billing unit!" },
              ]}
            >
              <Select
                placeholder="Select an option"
                optionFilterProp="children"
              >
                <Option key="1" value="meter">
                  METER
                </Option>
                <Option key="2" value="weight">
                  WEIGHT
                </Option>
              </Select>
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Rate"
              required
              name="rate"
              rules={[{ required: true, message: "Please input an rate!" }]}
            >
              <Input type="number" placeholder="Rate"/>
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Hsn"
              required
              name="hsn"
              rules={[{ required: true, message: "Please input hsn!" }]}
            >
              <Input
                placeholder="Hsn"
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Remark" name="remark">
              <Input   
                placeholder="Remark"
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

export default Quality;
