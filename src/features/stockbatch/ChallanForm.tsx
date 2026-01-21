import React, { useEffect, useState } from "react";
import {
  Form,
  Input,
  Row,
  Col,
  Button,
  Select,
  Collapse,
  DatePicker,
  Checkbox,
} from "antd";

import "./StockBatch.css";
import dayjs from "dayjs";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getStockDivideValueAction } from "./slice";
import { getQualityNameAsync } from "./stockBatchAction";
import { getMasterAsync } from "../party/PartyAction";
import { getPartyNameAsync } from "../quality/QualityAction";


const { Option } = Select;

interface ChallanFormProps {
  addTable: () => void;
  tableData: any;
  tableCount: number;
  setMasterName: (arg: any) => void;
  setFormData: (arg: any) => void;
}

const ChallanForm: React.FC<ChallanFormProps> = ({
  addTable,
  setFormData,
  tableCount,
  setMasterName,
  tableData,
}) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const [activeKey, setActiveKey] = useState<any>(["1"]);

  const { qualityData } = useAppSelector((state: any) => state.stock);
  const { masterData } = useAppSelector((state: any) => state.party);
  const { partyNameData } = useAppSelector((state: any) => state.quality);
  const { dataPrint } = useAppSelector((state: any) => state.stock);
  useEffect(() => {
    dispatch(getMasterAsync());
    dispatch(getPartyNameAsync());
  }, []);

  const onFinish = (values: any): void => {
    if (tableCount > 0) {
      setActiveKey([]);
      const challanDateValue = dayjs(values.challanDate).format("YYYY-MM-DD");
      const recevingDateValue = dayjs(values.recevingDate).format("YYYY-MM-DD");
      values.challanDate = challanDateValue;
      values.recevingDate = recevingDateValue;
      setFormData(values);
    } else {
      dispatch(getStockDivideValueAction());
      const challanDateValue = dayjs(values.challanDate).format("YYYY-MM-DD");
      const recevingDateValue = dayjs(values.recevingDate).format("YYYY-MM-DD");
      values.challanDate = challanDateValue;
      values.recevingDate = recevingDateValue;
      setFormData(values);
      addTable();
      setActiveKey([]);
    }
  };

  const handleSelectChangeParty = (selectedValues: any): void => {
    if (selectedValues !== undefined) {
      dispatch(getQualityNameAsync(selectedValues));
      form.setFieldsValue({
        qualityId: [],
        masterDataId: [],
      });
    }
  };

  const handleSelectChangeQuality = (selectedValues: any): void => {
    if (selectedValues !== undefined) {
      const selectedOptions = qualityData.filter(
        (option: any) => selectedValues === option.id,
      );
      setMasterName(selectedOptions[0].masterData.masterName);
      form.setFieldsValue({
        masterDataId: selectedOptions[0].masterData.id,
        unit: selectedOptions[0].billingUnit,
      });
    }
  };
  const handlePanelChange = (keys: any): void => {
    setActiveKey(keys);
  };

  const handleSelectChange = (_value: any, option: any): void => {
    setMasterName(option.children);
  };

  const totalMeterSum: number = tableData.reduce(
    (totalSum: number, arr: Array<{ key: number; meter: number }>) => {
      if (Array.isArray(arr)) {
        return (
          totalSum +
          arr.reduce(
            (sum: number, obj: { meter: number }) => sum + obj.meter,
            0,
          )
        );
      } else {
        return totalSum;
      }
    },
    0,
  );

  const totalWeightSum: number = tableData.reduce(
    (totalSum: number, arr: Array<{ key: number; weight: number }>) => {
      if (Array.isArray(arr)) {
        return (
          totalSum +
          arr.reduce(
            (sum: number, obj: { weight: number }) => sum + +obj.weight,
            0,
          )
        );
      } else {
        return totalSum;
      }
    },
    0,
  );

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    if (
      dataPrint !== undefined &&
      dataPrint !== null &&
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      Object.keys(dataPrint).length !== 0
    ) {
      form.resetFields();
      setActiveKey(["1"]);
    }
  }, [dataPrint]);

  const handleInputEnter = (e: any): void => {
    e.preventDefault();
  };

  const handleCheckboxKeyPress = (e: any): void => {
    if (e.key === "Enter") {
      e.preventDefault();
    }
  };

  const clearPartyModule = (_value?: any, _option?: any): void => {
    // Clear any relevant state or perform necessary actions
    form.setFieldsValue({
      qualityId: "",
      masterDataId: "", // Clearing the qualityCode field, for example
    });
  };

  const formattedTotalMeterSum: string =
    typeof totalMeterSum === "number" ? totalMeterSum.toFixed(2) : "0.00";
  const formattedTotalWeightSum: string =
    typeof totalWeightSum === "number" ? totalWeightSum.toFixed(2) : "0.00";
  const totalObjectCount = tableData.reduce(
    (totalCount: number, arr: any) => totalCount + +arr.length,
    0,
  );

  return (
    <div className="colapse-main">
      <div className="">
        <Collapse
          activeKey={activeKey}
          expandIconPosition="end"
          onChange={handlePanelChange}
          className="overflow-hidden bg-primary"
          items={[
            {
              key: "1",
              label: <span className="text-white font-semibold">Challan Details</span>,
              children: (
                <Form layout="vertical" form={form} onFinish={onFinish} className="">
                  <Row gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }} align='bottom'>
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
                          onClear={clearPartyModule}
                          filterOption={(input: string, option: any) => {
                            const children =
                              option.partyName !== ""
                                ? option.partyName.toString().toLowerCase()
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
                          onChange={handleSelectChangeParty}
                        >
                          {partyNameData.map((option: any) => (
                            <Option
                              key={option.id}
                              value={option.id}
                              title={option.partyCode}
                              partyName={option.partyName}
                            >
                              <div className="flex justify-between">
                                <span>{option.partyName}</span>
                                <span>{option.partyCode}</span>
                              </div>
                            </Option>
                          ))}
                        </Select>
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={6}>
                      <Form.Item
                        label="Quality Name"
                        required
                        name="qualityId"
                        rules={[
                          {
                            required: true,
                            message: "Please select a quality name",
                          },
                        ]}
                      >
                        <Select
                          showSearch
                          allowClear
                          autoClearSearchValue
                          onClear={clearPartyModule}
                          placeholder="Select an option"
                          optionFilterProp="children"
                          filterOption={(input: any, option: any) =>
                            option.children
                              .toLowerCase()
                              .indexOf(input.toLowerCase()) >= 0
                          }
                          onChange={handleSelectChangeQuality}
                        >
                          {qualityData.map((option: any) => (
                            <Option key={option.id} value={option.id}>
                              {option.qualityCode}
                            </Option>
                          ))}
                        </Select>
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={4}>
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
                          onChange={handleSelectChange}
                        >
                          {masterData.map((option: any) => (
                            <Option key={option.id} value={option.id}>
                              {option.masterName}
                            </Option>
                          ))}
                        </Select>
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={6}>
                      <Form.Item
                        label="Challan Date"
                        name="challanDate"
                        className="w-full"
                        rules={[
                          {
                            required: true,
                            message: "Please select Challan Date",
                          },
                        ]}
                      >
                        <DatePicker className="w-full" disabledDate={(current) => current && current.isAfter(dayjs(), 'day')} />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={4}>
                      <Form.Item
                        label="Receive Date"
                        name="recevingDate"
                        className="w-full"
                        rules={[
                          {
                            required: true,
                            message: "Please select Receive Date",
                          },
                        ]}
                        initialValue={dayjs()}
                      >
                        <DatePicker className="w-full" disabledDate={(current) => current && current.isAfter(dayjs(), 'day')}/>
                      </Form.Item>
                    </Col>

                    <Col xs={24} sm={8} md={8} lg={4}>
                      <Form.Item
                        label="GSM"
                        required
                        name="g_gsm"
                        rules={[
                          { required: true, message: "Please input a party gsm!" },
                        ]}
                      >
                        <Input
                          type="number"
                          placeholder="G GSM"
                          onPressEnter={handleInputEnter}
                          step="1"
                          onChange={(e) => {
                            const value = Number(e.target.value);
                            e.target.value = Number.isNaN(value) ? "" : Math.floor(value).toString();
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "." || e.key === "," || e.key === "-") {
                              e.preventDefault();
                            }
                          }}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={4}>
                      <Form.Item
                        label="Width"
                        required
                        name="g_width"
                        rules={[{ required: true, message: "Please input a width!" }]}
                      >
                        <Input
                          type="number"
                          placeholder="G width"
                          onPressEnter={handleInputEnter}
                          step="0.01" 
                          onInput={(e: React.FormEvent<HTMLInputElement>) => {
                            const input = e.target as HTMLInputElement;
                            const value = input.value;
                            const parts = value.split(".");
                            if (parts[1] && parts[1].length > 2) {
                              input.value = Number(value).toFixed(2);
                            }
                          }}
                          onKeyDown={(e: any) => {
                            if (e.key === "." && e.target.value.includes(".")) {
                              e.preventDefault();
                            }
                          }}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={4}>
                      <Form.Item
                        label="Unit"
                        required
                        name="unit"
                        rules={[{ required: true, message: "Please input a unit!" }]}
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
                    <Col xs={24} sm={8} md={8} lg={4}>
                      <Form.Item
                        label="Fabric Value"
                        required
                        name="fabricValue"
                        rules={[
                          { required: true, message: "Please input a fabric value!" },
                        ]}
                      >
                        <Input
                          type="number"
                          placeholder="fabricValue"
                          onPressEnter={handleInputEnter}
                          step="0.01" 
                          onInput={(e: React.FormEvent<HTMLInputElement>) => {
                            const input = e.target as HTMLInputElement;
                            const value = input.value;
                            const parts = value.split(".");
                            if (parts[1] && parts[1].length > 2) {
                              input.value = Number(value).toFixed(2);
                            }
                          }}
                          onKeyDown={(e: any) => {
                            if (e.key === "." && e.target.value.includes(".")) {
                              e.preventDefault();
                            }
                          }}
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={4}>
                      <Form.Item
                        name="reWork"
                        valuePropName="checked"
                        initialValue={false}
                      >
                        <Checkbox onKeyPress={handleCheckboxKeyPress}>
                          Re-Work
                        </Checkbox>
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={8}>
                      <Form.Item label="Remarks" name="remarks">
                        <Input.TextArea
                          placeholder="Remarks"
                          onPressEnter={handleInputEnter}
                          autoSize={{ minRows: 2, maxRows: 2 }} // Adjust height dynamically
                        />
                      </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={{ span: 4, offset: 12 }} className="flex justify-end items-end">
                      <Form.Item>
                        <Button
                          type="primary"
                          htmlType="submit"
                        >
                          {tableCount > 0 ? "Update" : "Add"}
                        </Button>
                      </Form.Item>
                    </Col>
                  </Row>
                </Form>
              ),
            },
          ]}
        />
        <div className="flex w-full items-center mt-2 bg-primary rounded-lg pt-3 pl-3 pb-3">
          <h3 className="text-white font-semibold w-1/2">Batch</h3>
          <div className="flex flex-1 justify-between w-1/2 gap-2">
            <div className="flex items-center w-1/3 gap-2">
              <span className="text-white font-semibold">Total Mtr:</span>
              <span className="text-white font-semibold">{formattedTotalMeterSum}</span>
            </div>
            <div className="flex items-center w-1/3 gap-2">
              <span className="text-white font-semibold">Total Wt:</span>
              <span className="text-white font-semibold">{formattedTotalWeightSum}</span>
            </div>
            <div className="flex items-center w-1/3 gap-2">
              <span className="text-white font-semibold">Total Gr:</span>
              <span className="text-white font-semibold">{totalObjectCount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallanForm;
