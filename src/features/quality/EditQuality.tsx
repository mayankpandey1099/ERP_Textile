import React, { useEffect, useState } from "react";

import { Form, Input, Row, Col, Button, Space, Select, Spin } from "antd";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getMasterAsync } from "../party/PartyAction";
import { getPartyNameAsync, putQualityAsync } from "./QualityAction";
import { resetQualityByIdAction, setPageNo } from "./slice";
import { fetchQualityCodeAsync } from "../report/ReportAction";
import { getQualityNameAsync } from "../stockbatch/stockBatchAction";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ApiStatus } from "../jetSequence/slice";


const { Option } = Select;

const EditQuailty: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const [qualityId, setQualityId] = useState<any>(null);
  const [qualityUpdateData, setQualityUpdateData] = useState<any>(null);
  const { partyNameData, qualityCategoryData, putData, putLoading } =
    useAppSelector((state: any) => state.quality);
  const { masterData } = useAppSelector((state: any) => state.party);
  const { qualityData, editLoading } = useAppSelector((state: any) => state.stock);
  const navigate = useNavigate();
  const idParams = useParams();
  const location = useLocation();
  const partyId = location.state?.partyId;
  const searchParams: any = new URLSearchParams(location.search);
  const returnPage = parseInt(searchParams.get('page'));


  useEffect(() => {
    if (qualityUpdateData !== null && typeof qualityUpdateData === "object") {
      form.setFieldsValue({
        qualityCode: qualityUpdateData?.qualityCode,
        r_gsm: qualityUpdateData?.r_gsm,
        r_width: qualityUpdateData.r_width,
        inwardUnit: qualityUpdateData.inwardUnit,
        billingUnit: qualityUpdateData.billingUnit,
        rate: qualityUpdateData.rate,
        partyId: qualityUpdateData.party.id,
        qualityCategoryId: qualityUpdateData.qualityCategory.id,
        masterDataId: qualityUpdateData.masterData.id,
      });
    }
  }, [qualityUpdateData]);

  useEffect(() => {
    dispatch(getPartyNameAsync());
    dispatch(getMasterAsync());
    dispatch(resetQualityByIdAction());
    dispatch(fetchQualityCodeAsync());
  }, []);

  useEffect(() => {
    if (putData !== null && putData !== false) {
      form.resetFields();
      setQualityUpdateData(null);
      dispatch(setPageNo(returnPage));
      navigate("/quality/view");
    }
  }, [putData]);

  const onFinish = (values: any): void => {
    const data = {
      id: qualityId,
      qualityCode: values.qualityCode,
      r_gsm: values.r_gsm,
      r_width: values.r_width,
      inwardUnit: values.inwardUnit,
      billingUnit: values.billingUnit,
      rate: values.rate,
      qualityCategoryId: values.qualityCategoryId,
      masterDataId: values.masterDataId,
    };
    try {
      dispatch(putQualityAsync(data));
    } catch (error) {
      console.error("API call failed:", error);
    }
  };
  
  useEffect(()=>{
    dispatch(getQualityNameAsync(partyId));
  }, []);

  useEffect(()=>{
    if(qualityData.length != 0){
      const selectedOptions = qualityData.filter(
        (option: any) => parseInt(idParams.id ?? "0", 10) === option.id,
      );
      setQualityId(selectedOptions[0].id);
      setQualityUpdateData(selectedOptions[0]);
    }
  }, [qualityData]);

  const handleCancel = ()=>{
    dispatch(setPageNo(returnPage));
    navigate("/quality/view");
  }

  return (
    <div className="p-3 m-3 bg-white rounded-lg">
      {editLoading === ApiStatus.loading ? (
        <div className="flex justify-center items-center h-full">
          <Spin size="large" />
        </div>
      ) : editLoading === ApiStatus.error ? (
        <div className="flex justify-center items-center h-full text-red-500 font-bold">
          Error loading quality data. Please try again later.
        </div>
      ) : qualityUpdateData !== null && typeof qualityUpdateData === "object" && (
        <Form layout="vertical" form={form} onFinish={onFinish}>
          <Row
            gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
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
                  placeholder="Select an option"
                  optionFilterProp="children"
                  filterOption={(input: string, option: any) => {
                    const children =
                      option.children !== ""
                        ? option.children.toString().toLowerCase()
                        : "";
                    const title =
                      option.title !== ""
                        ? option.title.toString().toLowerCase()
                        : "";
                    return (
                      (typeof children === "string" &&
                        children.includes(input.toLowerCase())) ||
                      (typeof title === "string" &&
                        title.includes(input.toLowerCase()))
                    );
                  }}
                  disabled
                >
                  {partyNameData.map((option: any) => (
                    <Option
                      key={option.id}
                      value={option.id}
                      title={option.partyCode}
                    >
                      {option.partyName} - {option.partyCode}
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
                    option.children
                      .toLowerCase()
                      .indexOf(input.toLowerCase()) >= 0
                  }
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
                    option.children
                      .toLowerCase()
                      .indexOf(input.toLowerCase()) >= 0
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
                  size="large"
                  prefix={<UserOutlined className="site-form-item-icon" />}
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
                  size="large"
                  prefix={<LockOutlined className="site-form-item-icon" />}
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
                <Input
                  placeholder="Rate"
                />
              </Form.Item>
            </Col>
          </Row>
          <Space wrap className="btn-group">
            <Button type="primary" htmlType="submit" disabled={putLoading}>
              Save
            </Button>
            <Button onClick={handleCancel}>Cancel</Button>
          </Space>
        </Form>
      )}
    </div>
  );
};

export default EditQuailty;
