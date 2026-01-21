/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/strict-boolean-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { CloseCircleOutlined } from "@ant-design/icons";
import { Form, Row, Col, Button, Select, Input, Modal } from "antd";
import "./JetSequence.css";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import {
  clearLotData,
  requestLotNoStart,
  submitPlnReqFunctionStart,
  clearPlnRequestSuccesss,
} from "./slice";
const { Option } = Select;

const fromOption = [
  { value: "Grey", label: "Grey" },
  { value: "Drum", label: "Drum" },
  { value: "Softliena", label: "Softliena" },
  { value: "Charkha", label: "Charkha" },
  { value: "Long", label: "Long" },
  { value: "Folding", label: "Folding" },
  { value: "Jet", label: "Jet" },
  { value: "Zero-Zero", label: "Zero-Zero" },
  { value: "Stenter", label: "Stenter" },
];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const optionsMap: Record<string, string[]> = {
  Grey: ["Jet", "Stenter", "Zero-Zero", "Charkha", "Long", "Softliena"],
  Charkha: ["Drum"],
  Drum: ["Jet", "Stenter", "Softliena"],
  Softliena: ["Jet", "Stenter", "Long", "Softliena"],
  Long: ["Jet", "Stenter", "Long", "Softliena"],
  Jet: ["Jet", "Stenter", "Long", "Softliena"],
  "Zero-Zero": ["Jet", "Stenter", "Zero-Zero", "Long", "Softliena", "Folding"],
  Stenter: ["Jet", "Stenter", "Zero-Zero", "Long", "Softliena", "Folding"],
  Folding: ["Jet", "Stenter", "Zero-Zero", "Long", "Softliena"],
};

interface PlnRequestProps {
  isModalVisible: boolean;
  setIsModalVisible: (visible: boolean) => void;
}

const PlnRequestModal: React.FC<PlnRequestProps> = ({
  isModalVisible,
  setIsModalVisible,
}) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const [ToOption, setToOption] = useState<any>([]);
  const [dataTable, setDataTable] = useState<any>([]);
  const { requestLotdata, plnRequestSuccess } = useAppSelector(
    (state: any) => state.jets,
  );

  const generateToOption = (option: string): void => {
    setToOption(
      optionsMap[option].map((item) => ({ value: item, label: item })),
    );
  };

  useEffect(() => {
    setToOption([]);
    generateToOption("Grey");
  }, []);

  useEffect(() => {
    if (plnRequestSuccess) {
      setIsModalVisible(false);
      dispatch(clearPlnRequestSuccesss());
    }
  }, [plnRequestSuccess]);

  useEffect(() => {
    if (requestLotdata !== null) {
      form.setFieldsValue({
        totalTaka: requestLotdata.count,
        qualityCode: requestLotdata.qualityCode,
        partyCode: requestLotdata.partyCode,
      });
    } else {
      form.setFieldsValue({
        totalTaka: 0,
      });
    }
  }, [requestLotdata]);

  const handleRequiredTaka = (value: number): any => {
    console.log("value", value);
    form.setFieldsValue({
      requiredtaka: value,
    });
  };

  const compareLotNumberValue = (array: any, lotNumber: any): boolean => {
    const hasLotNumber = array.some((obj: any) => obj.lotNo === lotNumber);
    if (hasLotNumber === false) {
      return false;
    }
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const uniqueValues = new Set(
      array
        .filter((obj: any) => obj.lotNo === lotNumber)
        .map((obj: any) => obj.lotNo),
    );
    return uniqueValues.size === 1;
  };

  const onFinish = (values: any): void => {
    const result = compareLotNumberValue(dataTable, values.lotNo);
    if (
      requestLotdata.count >= +values.requiredtaka &&
      +values.requiredtaka !== 0 &&
      !result
    ) {
      setDataTable((pre: any) => {
        return [
          ...pre,
          {
            lotNo: values.lotNo,
            qualityCode: requestLotdata.qualityCode,
            totalTaka: requestLotdata.count,
            requiredtaka: values.requiredtaka,
          },
        ];
      });
      form.setFieldsValue({ lotNo: "", requiredtaka: "", totalTaka: "" });
      dispatch(clearLotData());
    }
  };

  const submitPlnReq = (): any => {
    // const fabricFrom = form.getFieldValue("fabricFrom");
    const fabricFrom = "Grey";
    const fabricTo = form.getFieldValue("fabricTo");
    // const fromMc = form.getFieldValue("fromMc");
    const toMc = form.getFieldValue("toMc");
    const requestData = dataTable.map((item: any) => {
      return { lotNo: item.lotNo, requiredValue: item.requiredtaka };
    });
    const data = { fabricFrom, fabricTo, toMc, requestData };
    console.log(data);
    dispatch(submitPlnReqFunctionStart(data) as any);
  };

  const handleDeleteCard = (index: number): any => {
    setDataTable((prevData: any) =>
      prevData.filter((_: any, i: number) => i !== index),
    );
  };

  return (
    <Modal
      className="mt--50px"
      title="LabNo"
      open={isModalVisible}
      onOk={submitPlnReq}
      onCancel={() => {
        setIsModalVisible(false);
      }}
      width={900}
    >
      <div
        className="p-2.5 w-4/5 mx-auto rounded-sm h-500px"
      >
        <Form
          className={"custom-form"}
          labelCol={{ span: 8 }}
          wrapperCol={{ span: 14 }}
          layout="horizontal"
          form={form}
          onFinish={onFinish}
          // style={{ maxWidth: 600 }}
        >
          <Row gutter={{ xs: 6, sm: 12, md: 20, lg: 24 }}>
            <Col xs={24} sm={12} md={12} lg={12}>
              <Form.Item
                label="Fabric From"
                name="fabricFrom"
                className="custom-label"
                // rules={[
                //   {
                //     required: true,
                //     message: "Please input a Fabric From",
                //   },
                // ]}
              >
                <Select
                  showSearch
                  className="w-full h-40px"
                  placeholder="Select an option"
                  defaultValue={"Grey"}
                  value={"Grey"}
                  optionFilterProp="children"
                  filterOption={(input: any, option: any) =>
                    option.children
                      .toLowerCase()
                      .indexOf(input.toLowerCase()) >= 0
                  }
                  // onChange={handleSelectChange}
                  disabled
                >
                  {fromOption.map((option: any) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={12} md={12} lg={12}>
              <Form.Item
                label="Fabric To"
                name="fabricTo"
                initialValue={"Jet"}
                rules={[
                  {
                    required: true,
                    message: "Please input a Fabric To",
                  },
                ]}
              >
                <Select
                  showSearch
                  className="w-full h-40px"
                  placeholder="Select an option"
                  optionFilterProp="children"
                  defaultValue={"Jet"}
                  filterOption={(input: any, option: any) =>
                    option.children
                      .toLowerCase()
                      .indexOf(input.toLowerCase()) >= 0
                  }
                >
                  {ToOption.map((option: any) => (
                    <Option key={option.value} value={option.value}>
                      {option.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={16} sm={12} md={12} lg={12}>
              <Form.Item
                label="Machine To"
                name="toMc"
                rules={[
                  {
                    required: true,
                    message: "Please input a Machine No",
                  },
                ]}
              >
                <Input size="large" placeholder="Machine To" />
              </Form.Item>
            </Col>
            <Col xs={16} sm={12} md={12} lg={12}>
              <Form.Item
                label="Lot No"
                name="lotNo"
                rules={[
                  {
                    required: true,
                    message: "Please input a lot No",
                  },
                ]}
              >
                <Input
                  size="large"
                  placeholder="Lot No"
                  type="number"
                  onKeyDown={(e) => {
                    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                      e.preventDefault();
                    }
                  }}
                  onWheel={(e) => {
                    e.preventDefault();
                    e.currentTarget.blur();
                  }}
                  onChange={(e) => {
                    if (String(e.target.value).length >= 5) {
                      const data = {
                        lotNo: e.target.value,
                        fabricFrom: "Grey",
                      };

                      dispatch(requestLotNoStart(data) as any);
                    }
                  }}
                />
              </Form.Item>
            </Col>
            <Col xs={12} sm={12} md={12} lg={12}>
              <Form.Item label="Required Taka" required name="requiredtaka">
                <Input
                  type="number"
                  size="large"
                  onKeyDown={(e) => {
                    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                      e.preventDefault();
                    }
                  }}
                  onWheel={(e) => {
                    e.preventDefault();
                    e.currentTarget.blur();
                  }}
                  placeholder="Required Taka"
                  addonAfter={
                    // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
                    requestLotdata?.count && (
                      <Button
                        onClick={() => {
                          // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                          handleRequiredTaka(requestLotdata?.count);
                        }}
                      >
                        {requestLotdata.count ? requestLotdata.count : ""}
                      </Button>
                    )
                  }
                />
              </Form.Item>
            </Col>
            <Col xs={12} sm={12} md={12} lg={12}>
              <Form.Item label="Total Taka" required name="totalTaka">
                <Input size="large" placeholder="Total taka" disabled />
              </Form.Item>
            </Col>
            <Col xs={12} sm={12} md={12} lg={12}>
              <Form.Item label="Quality Code" name="qualityCode">
                <Input size="large" placeholder="Quality Code" disabled />
              </Form.Item>
            </Col>
            <Col xs={12} sm={12} md={12} lg={12}>
              <Form.Item label="Party Code" name="partyCode">
                <Input size="large" placeholder="Party Code" disabled />
              </Form.Item>
            </Col>

            <Col xs={24} sm={8} md={8} lg={8}>
              <Button
                type="primary"
                htmlType="submit"
                className="w-full"
                size="large"
              >
                Add
              </Button>
            </Col>
          </Row>
        </Form>

        {dataTable.length > 0 &&
          dataTable.map((item: any, index: number) => {
            return (
              // eslint-disable-next-line react/jsx-key
              <div
                className="primary-bg w-full mt-2.5"
              >
                <Row
                  className="w-full flex items-center p-1.5 px-2.5"
                >
                  <Col sm={18}>
                    <div
                      className="flex justify-between"
                    >
                      <span className="text-30px">{item.lotNo}</span>
                      <span className="text-20px">
                        {item?.partyCode}
                      </span>
                    </div>
                    <div
                      className="flex justify-between"
                    >
                      <span className="text-40px">
                        {item.requiredtaka}/{item.totalTaka}
                      </span>
                      <span className="text-20px">
                        {item?.qualityCode}
                      </span>
                    </div>
                  </Col>
                  <Col
                    sm={6}
                    className="flex items-center justify-center"
                  >
                    <CloseCircleOutlined
                      onClick={() => {
                        handleDeleteCard(index);
                      }}
                      height={40}
                      width={40}
                    />
                  </Col>
                </Row>
              </div>
            );
          })}

        {/* {dataTable.length > 0 && (
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: "20px",
            }}
          >
            <Button
              type="primary"
              onClick={submitPlnReq}
              style={{ width: "100%" }}
              size="large"
            >
              Submit
            </Button>
          </div>
        )} */}
      </div>
    </Modal>
  );
};

export default PlnRequestModal;
