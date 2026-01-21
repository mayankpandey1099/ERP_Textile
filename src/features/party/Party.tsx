import React, { useEffect, useState } from "react";

import { Form, Input, Row, Col, Button, Space, Select, Collapse } from "antd";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getMasterAsync, postPartyAsync } from "./PartyAction";
import PartyAddressForm from "./PartyAddress";

const { Option } = Select;
const { Panel } = Collapse;


const GST_NUMBER_REGEX =
  /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/;

const Party: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const [addresses, setAddresses] = useState([{ isDefault: true }]);

  const { data, isLoading, masterData } = useAppSelector(
    (state: any) => state.party,
  );

  const validateGSTNumber = async (_: any, value: string): Promise<void> => {
    if (value === null || value === undefined) {
      await Promise.reject(new Error("Please input a GST number!"));
    }

    if (!GST_NUMBER_REGEX.test(value)) {
      await Promise.reject(new Error("Invalid GST number format!"));
    }
    await Promise.resolve();
  };

  useEffect(() => {
    dispatch(getMasterAsync());
  }, []);

  useEffect(() => {
    if (data !== null && data !== false) {
      form.resetFields();
    }
  }, [data]);

  const addAddress = (): any => {
    setAddresses([...addresses, { isDefault: false }]);
  };

  const removeAddress = (index: number): any => {
    const newAddresses = addresses.filter((_, i) => i !== index);
    if (!newAddresses.some((addr) => addr.isDefault)) {
      newAddresses[0].isDefault = true;
    }
    setAddresses(newAddresses);
  };

  const handleDefaultChange = (index: number): any => {
    const newAddresses = addresses.map((addr, i) => ({
      ...addr,
      isDefault: i === index,
    }));
    setAddresses(newAddresses);
  };

  const onFinish = (values: any): void => {
    let contactPerson = null;
    let broker = null;
    let partyAddresses: any = values.addresses;

    partyAddresses = partyAddresses.map((add: any, index: any) => ({
      ...add,
      isPrimary: index === 0,
      ...addresses[index]
    }));
    if (values.personName !== undefined && values.personName !== "") {
      contactPerson = {
        name: values.personName,
        contactNo: values.personContact,
        email: values.personEmail ?? null,
      };
    }
    if (values.brokerName !== undefined && values.brokerName !== "") {
      broker = {
        name: values.brokerName,
        contactNo: values.brokerContact,
        email: values.brokerEmail ?? null,
      };
    }

    const data = {
      partyName: values.partyName,
      partyCode: values.partyCode,
      gstin: values.gstNumber,
      email: values.email ?? null,
      contactNo: values.contactNumber,
      discount: +values.discount,
      paymentDaysLimit: +values.paymentDays,
      creditLimit: values.creditLimit,
      partyAddresses,
      contactPerson: contactPerson ?? null,
      broker: broker ?? null,
      masterDataId: values.masterDataId,
    };
    try {
      dispatch(postPartyAsync(data));
    } catch (error) {
      console.error("API call failed:", error);
    }
  };

  return (
    <div>
      <Form layout="vertical" form={form} onFinish={onFinish}>
        <Collapse
          expandIconPosition="end"
          className="bg-primary rounded-lg overflow-hidden"
          defaultActiveKey={["1"]}
        >
          <Panel
            header={
              <span className="text-white font-semibold">Party Details</span>
            }
            key="1"
          >
            <div className="p-3 bg-white my-3">
              <Row gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
                <Col xs={24} sm={8} md={8} lg={8}>
                  <Form.Item
                    label="Party Name"
                    required
                    name="partyName"
                    rules={[
                      {
                        required: true,
                        message: "Please input a party name!",
                      },
                    ]}
                  >
                    <Input placeholder="Party Name" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8} md={8} lg={8}>
                  <Form.Item
                    label="Party Code"
                    required
                    name="partyCode"
                    rules={[
                      {
                        required: true,
                        message: "Please input a party code!",
                      },
                    ]}
                  >
                    <Input placeholder="Party Code" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8} md={8} lg={8}>
                  <Form.Item
                    label="Master Name"
                    required
                    name="masterDataId"
                    rules={[
                      {
                        required: true,
                        message: "Please select a master name",
                      },
                    ]}
                  >
                    <Select
                      showSearch
                      placeholder="Select an option"
                      optionFilterProp="children"
                      filterOption={(input: any, option: any) =>
                        option?.children
                          ?.toLowerCase()
                          .includes(input.toLowerCase())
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
                    label="GSTIN"
                    required
                    name="gstNumber"
                    rules={[{ validator: validateGSTNumber }]}
                  >
                    <Input placeholder="GSTIN" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8} md={8} lg={8}>
                  <Form.Item
                    label="Contact Number"
                    required
                    name="contactNumber"
                    rules={[
                      {
                        required: true,
                        message: "Please input a contact number!",
                      },
                      {
                        pattern: /^[0-9]+$/,
                        message: "Please enter only numbers!",
                      },
                    ]}
                  >
                    <Input
                      placeholder="Contact Number"
                      onKeyDown={(e) => {
                        const regex = /^[0-9]$/;
                        const allowedKeys = [
                          "Backspace",
                          "ArrowLeft",
                          "ArrowRight",
                          "Delete",
                          "Tab",
                        ];
                        if (!regex.test(e.key) && !allowedKeys.includes(e.key)) {
                          e.preventDefault();
                        }
                      }}
                      maxLength={15}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8} md={8} lg={8}>
                  <Form.Item label="Email" name="email">
                    <Input placeholder="Email" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8} md={8} lg={8}>
                  <Form.Item
                    label="Payment Days"
                    required
                    name="paymentDays"
                    rules={[
                      {
                        required: true,
                        message: "Please input payment days!",
                      },
                    ]}
                  >
                    <Input type="number" placeholder="Payment Days" min={0}
                      onKeyDown={(e) => {
                        if (e.key === "-") {
                          e.preventDefault();
                        }
                      }}  />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8} md={8} lg={8}>
                  <Form.Item
                    label="Discount"
                    required
                    name="discount"
                    rules={[
                      {
                        required: true,
                        message: "Please input a discount!",
                      },
                    ]}
                  >
                    <Input type="number" placeholder="Discount" min={0}
                      onKeyDown={(e) => {
                        if (e.key === "-") {
                          e.preventDefault();
                        }
                      }} 
                      />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8} md={8} lg={8}>
                  <Form.Item
                    label="Credit limit"
                    required
                    name="creditLimit"
                    rules={[
                      {
                        required: true,
                        message: "Please input a credit limit!",
                      },
                    ]}
                  >
                    <Input type="number" placeholder="Credit Limit" min={0}
                      onKeyDown={(e) => {
                        if (e.key === "-") {
                          e.preventDefault();
                        }
                      }}
                      />
                  </Form.Item>
                </Col>
              </Row>
            </div>
          </Panel>
        </Collapse>
        <Collapse
          expandIconPosition="end"
          className="bg-primary rounded-lg overflow-hidden mt-3"
          defaultActiveKey={["1"]}
        >
          <Panel
            header={
              <span className="text-white font-semibold">Address Details</span>
            }
            key="1"
          >
            {addresses.map((address, index) => (
              <div className="p-3 bg-white rounded-lg my-3" key={index}>
                <PartyAddressForm
                  index={index}
                  isDefault={address.isDefault}
                  addressesLength={addresses.length}
                  onRemove={() => removeAddress(index)}
                  onDefaultChange={() => handleDefaultChange(index)}
                  addAddress={addAddress}
                />
              </div>
            ))}
          </Panel>
        </Collapse>

        <Collapse
          expandIconPosition="end"
          className="bg-primary rounded-lg overflow-hidden mt-3"
          defaultActiveKey={["1"]}
        >
          <Panel
            header={
              <span className="text-white font-semibold">Contact Person</span>
            }
            key="1"
          >
            <div className="p-3 bg-white rounded-lg">
              <Row gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
                <Col xs={24} sm={8} md={8} lg={8}>
                  <Form.Item label="Name" name="personName">
                    <Input placeholder="Name" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8} md={8} lg={8}>
                  <Form.Item label="Contact Number" name="personContact">
                    <Input
                      placeholder="Contact Number"
                      onKeyDown={(e) => {
                        const regex = /^[0-9]$/;
                        const allowedKeys = [
                          "Backspace",
                          "ArrowLeft",
                          "ArrowRight",
                          "Delete",
                          "Tab",
                        ];
                        if (!regex.test(e.key) && !allowedKeys.includes(e.key)) {
                          e.preventDefault();
                        }
                      }}
                      maxLength={15}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8} md={8} lg={8}>
                  <Form.Item label="Email" name="personEmail">
                    <Input placeholder="Email" />
                  </Form.Item>
                </Col>
              </Row>
            </div>
          </Panel>
        </Collapse>

        <Collapse
          expandIconPosition="end"
          className="bg-primary rounded-lg overflow-hidden mt-3"
          defaultActiveKey={["1"]}
        >
          <Panel
            header={
              <span className="text-white font-semibold">Broker Person</span>
            }
            key="1"
          >
            <div className="p-3 bg-white rounded-lg">
              <Row gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
                <Col xs={24} sm={8} md={8} lg={8}>
                  <Form.Item label="Name" name="brokerName">
                    <Input placeholder="Name" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8} md={8} lg={8}>
                  <Form.Item label="Contact Number" name="brokerContact">
                    <Input
                      placeholder="Contact Number"
                      onKeyDown={(e) => {
                        const regex = /^[0-9]$/;
                        const allowedKeys = [
                          "Backspace",
                          "ArrowLeft",
                          "ArrowRight",
                          "Delete",
                          "Tab",
                        ];
                        if (!regex.test(e.key) && !allowedKeys.includes(e.key)) {
                          e.preventDefault();
                        }
                      }}
                      maxLength={15}
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8} md={8} lg={8}>
                  <Form.Item label="Email" name="brokerEmail">
                    <Input placeholder="Email" />
                  </Form.Item>
                </Col>
              </Row>
            </div>
          </Panel>
        </Collapse>
        <div className="p-3 bg-white rounded-lg my-3">
          <Space wrap className="btn-group">
            <Button type="primary" htmlType="submit" disabled={isLoading}>
              Save
            </Button>
            <Button>Cancel</Button>
          </Space>
        </div>
      </Form>
    </div>
  );
};

export default Party;