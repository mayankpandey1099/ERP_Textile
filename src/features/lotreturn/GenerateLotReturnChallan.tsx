import React, { useEffect, useRef, useState } from "react";
import {
  Form,
  Input,
  Row,
  Col,
  Button,
  Space,
  Checkbox,
  Select,
  Table,
} from "antd";
import {
  resetLotReturnAction
} from "./slice";
import { getLotReturnAsync, postLotReturnAsync } from "./LotReturnAction";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getPartyNameAsync } from "../quality/QualityAction";
import { DeleteOutlined } from "@ant-design/icons";
import FunctionPrint from "./FunctionPrint";
import { useReactToPrint } from "react-to-print";
import { resetPartyDetails } from "../party/slice";
import { getAddressByPartyIdAsync } from "../party/PartyAction";

const { Option } = Select;

interface DataItem {
  id: number;
}

const columns = [
  {
    title: "Taka No",
    dataIndex: "takaNo",
    key: "takaNo",
  },
  {
    title: "MTR",
    dataIndex: "mtr",
    key: "mtr",
  },
  {
    title: "WT",
    dataIndex: "wt",
    key: "wt",
  },
];

const columnsTransfer = [
  {
    title: "Delete",
    dataIndex: "delete",
    key: "delete",
  },
  {
    title: "Taka No",
    dataIndex: "takaNo",
    key: "takaNo",
  },
  {
    title: "MTR",
    dataIndex: "mtr",
    key: "mtr",
  },
  {
    title: "WT",
    dataIndex: "wt",
    key: "wt",
  },
];

const GenerateLotReturnChallan: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const [lotNumber, setLotNumber] = useState("");
  const [isPartyDiff, setIsPartyDiff] = useState(false);
  const [dataSourceValue, setDataSourceValue] = useState([]);
  const [selectData, setSelectData] = useState<DataItem[]>([]);
  const [selectDataTransfer, setSelectTransfer] = useState<any>([]);
  const [isAddingParty, setIsAddingParty] = useState(false);
  const [newParty, setNewParty] = useState("");

  const { isLoading, data, postData } = useAppSelector(
    (state: any) => state.lotReturn
  );
  const { partyNameData } = useAppSelector((state: any) => state.quality);
  const { partyDetails } = useAppSelector((state: any) => state.party);
  const [addressOptions, setAddressOptions] = useState<string[]>([]);


  const componentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    if (Object.keys(data).length !== 0) {
      form.setFieldsValue({
        partyName: data.party.partyName,
        qualityCode: data.quality.qualityCode,
        billingUnit: data.quality.billingUnit,
      });
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      setDataSourceValue(data.batchDataList);
      dispatch(getPartyNameAsync());
    }
  }, [data]);

  const onFinish = (values: any): void => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      if (lotNumber !== "" && Object.keys(data).length === 0) {
        dispatch(getLotReturnAsync(lotNumber));
      } else if (isPartyDiff) {
        const sendData = {
          ...values,
          qualityId: data?.quality.id,
          partyId: data?.party.id,
          returnBatchData: selectDataTransfer,
          ...(values?.partyId && { diffpartyId: values.partyId }), 
          diffPartyName: newParty? newParty: partyDetails.partyName,
        };
        dispatch(postLotReturnAsync(sendData));
      } else {
        const sendData = {
          ...values,
          qualityId: data?.quality.id,
          partyId: data?.party.id,
          returnBatchData: selectDataTransfer,
        };
        dispatch(postLotReturnAsync(sendData));
      }
    } catch (error) {
      console.error("API call failed:", error);
    }
  };

  const handleInputEnter = (e: any): void => {
    e.preventDefault();
  };

  const handleCheckboxKeyPress = (e: any): void => {
    if (e.key === "Enter") {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      setIsAddingParty(false);
      e.preventDefault();
    }
  };

  const handleCheckboxChange = (e: any): void => {
    const { checked } = e.target;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setIsPartyDiff(checked);
    setIsAddingParty(false);
    form.setFieldsValue({ isPartyDiff: checked });
  };

  const handleSelect = (selectedRowKeys: React.Key[], selectedRows: DataItem[]) => {
    console.log({selectedRowKeys});
    setSelectData(selectedRows);
  };

  const rowSelection = {
    selectedRowKeys: selectData.map((item) => item.id), 
    onChange: handleSelect, 
  };

  const handlerTransferFunction = (): void => {
    setSelectTransfer(selectData);
  };

  const dataSource = dataSourceValue.map((data: any) => ({
    key: data.id,
    ...data,
  }));

  const dataSourceTransfer = selectDataTransfer?.map(
    (data: any, index: number) => {
      return {
        key: `form-${index}`,
        ...data,
        delete: (
          <div
            onClick={() => {
              const filterItems = selectData.filter(
                (item: any) => item.id !== data.id
              );
              const filterItemsTansfer = selectDataTransfer.filter(
                (item: any) => item.id !== data.id
              );
              setSelectTransfer(filterItemsTansfer);
              setSelectData(filterItems);
            }}
          >
            <DeleteOutlined />
          </div>
        ),
      };
    }
  );

  useEffect(() => {
    form.resetFields();
    setDataSourceValue([]);
    setSelectData([]);
    setSelectTransfer([]);
    dispatch(resetLotReturnAction());
  }, []);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    if (Object.keys(postData).length !== 0) {
      handlePrint();
      form.resetFields();
      setDataSourceValue([]);
      setSelectData([]);
      setSelectTransfer([]);
      dispatch(resetLotReturnAction());
    }
  }, [postData]);

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
  });

  const handlePartyChange = async (value: string) => {
    if (value === "add-party") {
      setIsAddingParty(true);
      dispatch(resetPartyDetails());
      form.resetFields(["diffGstin", "shipToMobile", "shippingAddress", "partyId"]);
    } else {
      setIsAddingParty(false);
      form.setFieldsValue({ partyId: value });
      dispatch(getAddressByPartyIdAsync(value));
    }
  };

  useEffect(()=>{
    if (partyDetails) {
    form.setFieldsValue({
      diffGstin: partyDetails.gstin || "",
      shipToMobile: partyDetails.contactNo || "",
    });
    if (partyDetails.partyAddress?.length > 0) {
      setAddressOptions(partyDetails.partyAddress);
      form.setFieldsValue({ shippingAddress: undefined });
    } else {
      form.setFieldsValue({ shippingAddress: partyDetails.partyAddress || "" });
    }
  }
  }, [partyDetails]);

  useEffect(() => {
    if (isPartyDiff) {
      form.resetFields(["diffGstin", "shipToMobile", "shippingAddress", "partyId"]);
    }
  }, [isPartyDiff]); 

  return (
    <div>
      <div className="hidden">
        <FunctionPrint ref={componentRef} isPartyDiff={isPartyDiff} />
      </div>
      <Form
        layout="vertical"
        form={form}
        initialValues={{ lotNo: "" }}
        onFinish={onFinish}
      >
        <Row gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Lot Number"
              required
              name="lotNo"
              rules={[{ required: true, message: "Please input Lot Number!" }]}
            >
              <Input
                value={lotNumber}
                type="number"
                onChange={(e) => {
                  setLotNumber(e.target.value);
                }}
                onPressEnter={onFinish}
                placeholder="Lot Number"
              />
            </Form.Item>
          </Col>
          {/* <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item>
              <Input
                value={lotNumber}
                type="number"
                onChange={(e) => {
                  setLotNumber(e.target.value);
                }}
                onPressEnter={onFinish}
                placeholder="Lot Number"
              />
            </Form.Item>
          </Col> */}
        </Row>
        {/* eslint-disable-next-line @typescript-eslint/no-unsafe-argument */}
        {Object.keys(data).length !== 0 && (
          <>
            <Row gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
              <Col xs={24} sm={8} md={8} lg={8}>
                <Form.Item label="Party Name" name="partyName">
                  <Input readOnly />
                </Form.Item>
              </Col>
              <Col xs={24} sm={8} md={8} lg={8}>
                <Form.Item label="Quality Code" name="qualityCode">
                  <Input readOnly />
                </Form.Item>
              </Col>

              <Col xs={24} sm={8} md={8} lg={8}>
                <Form.Item label="Billing Unit" name="billingUnit">
                  <Input readOnly />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }} align="bottom">
              <Col xs={24} sm={8} md={8} lg={8}>
                <Form.Item
                  label="Delivery Person"
                  required
                  name="deliveryPerson"
                  rules={[
                    {
                      required: true,
                      message: "Please input a delivery person!",
                    },
                  ]}
                >
                  <Input onPressEnter={handleInputEnter} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={8} md={8} lg={8}>
                <Form.Item
                  label="Vehicle No"
                  required
                  name="vehicalNo"
                  rules={[
                    {
                      required: true,
                      message: "Please input a vehicle number!",
                    },
                  ]}
                >
                  <Input onPressEnter={handleInputEnter} />
                </Form.Item>
              </Col>
              <Col xs={24} sm={8} md={8} lg={8}>
                <Form.Item
                  name="isPartyDiff"
                  valuePropName="checked"
                  initialValue={false}
                >
                  <Checkbox
                    onKeyPress={handleCheckboxKeyPress}
                    onChange={handleCheckboxChange}
                  >
                    is Party Different
                  </Checkbox>
                </Form.Item>
              </Col>
              {/* eslint-disable-next-line @typescript-eslint/no-unsafe-argument */}
              {isPartyDiff && (
                <>
                  <Col xs={24} sm={8} md={8} lg={8}>
                    <Form.Item
                      label="Party Name"
                      required
                      name="partyId"
                      rules={[
                        {
                          required: true,
                          message: "Please select a party name",
                        },
                      ]}
                    >
                      {isAddingParty ? (
                        <Input
                          placeholder="Enter new party name"
                          value={newParty}
                          onChange={(e) => setNewParty(e.target.value)}
                          suffix={
                            <span
                              className="cursor-pointer text-black text-sm"
                              onClick={() => {
                                setIsAddingParty(false);
                                setNewParty("");
                                form.resetFields(["diffGstin", "shipToMobile", "shippingAddress", "partyId"]);
                              }}
                            >
                              x
                            </span>
                          }
                        />
                      ) : (
                        <Select
                          showSearch
                          placeholder="Select an option"
                          optionFilterProp="children"
                          filterOption={(input: string, option: any) => {
                            if (!option || option.value === "add-party") return false;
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
                          onChange={handlePartyChange}
                        >
                          <Option key="add-party" value="add-party">
                            <span className="font-bold">+ Add Party</span>
                          </Option>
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
                      )}
                    </Form.Item>
                  </Col>

                  <Col xs={24} sm={8} md={8} lg={8}>
                    <Form.Item
                      label="Address"
                      required
                      name="shippingAddress"
                      rules={[
                        { required: true, message: "Please input an address!" },
                      ]}
                    >
                      {isAddingParty || addressOptions.length === 0 ? (
                        <Input />
                      ) : (
                        <Select
                          placeholder="Select an address"
                          onChange={(value) =>
                            form.setFieldsValue({ shippingAddress: value })
                          }
                        >
                          {addressOptions.map((shippingAddress, index) => (
                            <Option key={index} value={shippingAddress}>
                              {shippingAddress}
                            </Option>
                          ))}
                        </Select>
                      )}
                    </Form.Item>
                  </Col>

                  {/* GSTIN Field */}
                  <Col xs={24} sm={8} md={8} lg={8}>
                    <Form.Item
                      label="GSTIN"
                      required
                      name="diffGstin"
                      rules={[{ required: true, message: "Please input GST!" }]}
                    >
                      <Input disabled={!isAddingParty} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={8} md={8} lg={8}>
                    <Form.Item
                      label="Mobile No"
                      required
                      name="shipToMobile"
                      rules={[
                        { required: true, message: "Please input Mobile No" },
                      ]}
                    >
                      <Input disabled={!isAddingParty} />
                    </Form.Item>
                  </Col>
                </>
              )}
            </Row>
          </>
        )}
        {/* eslint-disable-next-line @typescript-eslint/no-unsafe-argument */}
        {Object.keys(data).length !== 0 && (
          <div className="flex justify-between items-start">
            <Table
              dataSource={dataSource}
              columns={columns}
              pagination={false}
              scroll={{ y: 300 }}
              className="w-[40%]" 
              size="small"
              bordered
              rowSelection={rowSelection}
            />
            <Button onClick={handlerTransferFunction} type="primary">
              Transfer
            </Button>
            <Table
              dataSource={dataSourceTransfer}
              columns={columnsTransfer}
              pagination={false}
              scroll={{ y: 300 }}
              className="w-[40%]"
              size="small"
              bordered
            />
          </div>
        )}
        <Space wrap className="btn-group">
          <Button
            type="primary"
            htmlType="submit"
            disabled={isLoading || selectDataTransfer.length === 0}
          >
            {isLoading === true ? "Loading..." : "Submit"}
          </Button>
          <Button>Cancel</Button>
        </Space>
      </Form>
    </div>
  );
};

export default GenerateLotReturnChallan;
