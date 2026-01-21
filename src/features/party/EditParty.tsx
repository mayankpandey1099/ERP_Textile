/* eslint-disable @typescript-eslint/strict-boolean-expressions */
import React, { useEffect, useState } from "react";

import { Form, Input, Row, Col, Button, Space, Select, Spin } from "antd";
import { LockOutlined } from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import {
  resetPartyByIdAction,
  setPageNo
} from "./slice";
import { getMasterAsync, getPartyByIdAsync, putPartyAsync } from "./PartyAction";
import PartyAddressForm from "./PartyAddress";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ApiStatus } from "../jetSequence/slice";

const { Option } = Select;

const GST_NUMBER_REGEX =
  /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/;

const EditParty: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const [partyId, setPartyId] = useState<any>(null);
  const [addresses, setAddresses] = useState<any>([]);
  const { putData, putLoading, masterData, editPartyData, editLoading } = useAppSelector(
    (state: any) => state.party,
  );
  const idPage = useParams();
  const location = useLocation();
  const searchParams: any = new URLSearchParams(location.search);
  const returnPage = parseInt(searchParams.get('page'));
  const navigate = useNavigate();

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
    if (editPartyData !== null && typeof editPartyData === "object") {
      const partyAddress = editPartyData.partyAddress;
      setAddresses(partyAddress)
      const contactPerson = (editPartyData?.contactPerson?.id) ? {
        contactPersonId: editPartyData?.contactPerson?.id,
        personName: editPartyData?.contactPerson?.name,
        personContact: editPartyData?.contactPerson?.contactNo,
        personEmail: editPartyData?.contactPerson?.email,
      } : null;
      const broker = editPartyData?.broker?.id ? {
        brokerId: editPartyData?.broker?.id,
        brokerName: editPartyData?.broker?.name,
        brokerContact: editPartyData?.broker?.contactNo,
        brokerEmail: editPartyData?.broker?.email,
      } : null;
      const data = {
        partyName: editPartyData.partyName,
        partyCode: editPartyData.partyCode,
        gstNumber: editPartyData.gstin,
        email: editPartyData.email === "NULL" ? null : editPartyData.email,
        contactNumber: editPartyData.contactNo,
        discount: editPartyData.discount,
        paymentDays: editPartyData.paymentDaysLimit,
        creditLimit: editPartyData.creditLimit,
        masterDataId: editPartyData.masterData.id,
      };

      form.setFieldsValue({ ...data, ...broker, ...contactPerson, addresses: partyAddress })
    }
  }, [editPartyData]);

  useEffect(() => {
    dispatch(getMasterAsync());
    dispatch(resetPartyByIdAction());
  }, []);

  useEffect(() => {
    if (putData !== null && putData !== false) {
      form.resetFields();
      dispatch(setPageNo(returnPage));
      navigate("/party/view");
    }
  }, [putData]);

  useEffect(()=>{
    setPartyId(idPage.id);
    dispatch(getPartyByIdAsync(idPage.id));
  }, []);

  const onFinish = (values: any): void => {
    let contactPerson = null;
    let broker = null;
    let partyAddresses: any = values.addresses;
    if (values.personName !== "") {
      contactPerson = {
        name: values.personName,
        contactNo: values.personContact,
        email: values.personEmail ?? null,
      };
    }
    if (values.brokerName !== "") {
      broker = {
        name: values.brokerName,
        contactNo: values.brokerContact,
        email: values.brokerEmail ?? null,
      };
    }

    partyAddresses = partyAddresses.map((add: any, index: any) => ({
      id: addresses[index].id ?? 0,
      addressLine1: add.addressLine1,
      addressLine2: add.addressLine2,
      city: add.city,
      state: add.state,
      pinCode: add.pinCode,
      isDefault: addresses[index].isDefault,
      shipTo: add.shipTo,
    }));

    const data = {
      id: parseInt(partyId),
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
      dispatch(putPartyAsync(data));
    } catch (error) {
      console.error("API call failed:", error);
    }
  };

  const addAddress = (): any => {
    setAddresses([...addresses, { addressLine1: "", addressLine2: "", city: "", state: "", pinCode: "", isDefault: false }]);
  };

  const removeAddress = (index: number): any => {
    const newAddresses = addresses.filter((_: any, i: any) => i !== index);
    if (!newAddresses.some((addr: any) => addr.isDefault)) {
      newAddresses[0].isDefault = true;
    }
    setAddresses(newAddresses);
  };

  const handleDefaultChange = (index: number): any => {
    const newAddresses = addresses.map((addr: any, i: any) => ({
      ...addr,
      isDefault: i === index,
    }));
    setAddresses(newAddresses);
  };

  const handleCancel = ()=>{
    dispatch(setPageNo(returnPage));
    navigate("/party/view");
  }

  return (
    <div className="p-3 m-3 bg-white rounded-lg">
      {editLoading === ApiStatus.loading ? (
        <div className="flex justify-center items-center h-full">
          <Spin size="large" />
        </div>
      ) : editLoading === ApiStatus.error ? (
        <div className="flex justify-center items-center h-full text-red-500 font-bold">
          Error loading party data. Please try again later.
        </div>
      ) : editPartyData !== null && typeof editPartyData === "object" && (
        <Form
          layout="vertical"
          form={form}
          onFinish={onFinish}
          initialValues={{
            brokerEmail: "",
            brokerName: "",
            brokerContact: "",
            personName: "",
            personContact: "",
            personEmail: "",
            email: "",
          }}
        >
           <div  className='p-3 bg-white rounded-lg my-3'>
          <Row
            gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }} >
            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item
                label="Party Name"
                required
                name="partyName"
                rules={[
                  { required: true, message: "Please input a party name!" },
                ]}
              >
                <Input
                  placeholder="Party Name"
                  readOnly
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item
                label="Party Code"
                required
                name="partyCode"
                rules={[
                  { required: true, message: "Please input a party code!" },
                ]}
              >
                <Input
                  placeholder="Party Code"
                  readOnly
                />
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
                label="GSTIN"
                required
                name="gstNumber"
                rules={[{ validator: validateGSTNumber }]}
              >
                <Input
                  placeholder="GSTIN"
                  readOnly
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item
                label="Contact Number"
                required
                name="contactNumber"
                rules={[
                  { required: true, message: "Please input a contact number!" },
                ]}
              >
                <Input
                  placeholder="Contact Number"
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item label="Email" name="email">
                <Input
                  placeholder="Email"
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item
                label="Payment Days"
                required
                name="paymentDays"
                rules={[
                  { required: true, message: "Please input payment days!" },
                ]}
              >
                <Input
                  type="number"
                  placeholder="Payment Days"
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item
                label="Discount"
                required
                name="discount"
                rules={[
                  { required: true, message: "Please input a discount!" },
                ]}
              >
                <Input
                  
                  type="number"
                  placeholder="Discount"
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item
                label="Credit limit"
                required
                name="creditLimit"
                rules={[
                  { required: true, message: "Please input a credit limit!" },
                ]}
              >
                <Input
                  
                  type="number"
                  placeholder="Credit Limit"
                />
              </Form.Item>
            </Col>
          </Row>
          </div>

          {addresses.map((address: any, index: number) => (
             <div  className='p-3 bg-white rounded-lg my-3'  key={index}>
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

          <div  className='p-3 bg-white rounded-lg my-3'>
          <div className="text-base font-semibold mb-2">
            Contact Person
          </div>
          <Row
            gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item label="Name" name="personName">
                <Input
                  placeholder="Name"
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item label="Contact Number" name="personContact">
                <Input
                  
                  prefix={<LockOutlined className="site-form-item-icon" />}
                  placeholder="Contact Number"
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item label="Email" name="personEmail">
                <Input
                  placeholder="Email"
                />
              </Form.Item>
            </Col>
          </Row>
          </div>

          <div  className='p-3 bg-white rounded-lg my-3'>
          <div className="text-base font-semibold mb-2">
            Broker Person
          </div>

          <Row
            gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item label="Name" name="brokerName">
                <Input
                  placeholder="Name"
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item label="Contact Number" name="brokerContact">
                <Input
                  placeholder="Contact Number"
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item label="Email" name="brokerEmail">
                <Input
                  placeholder="Email"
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
          </div>
        </Form>
      )}
    </div>
  );
};

export default EditParty;
