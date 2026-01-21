import React, { useEffect, useState } from "react";
import { Form, Row, Col, Button, Space, Select, DatePicker } from "antd";

import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getMasterAsync } from "../party/PartyAction";
import { getPartyNameAsync } from "../quality/QualityAction";
import {
  resetReportAction,
} from "./slice";
import { fetchQualityCodeAsync,fetchGstRegistrationAsync, fetchLegureSummaryAsync, fetchPendingReportAsync, reportSalesAsync, reportInwardAsync, fetchLegureAsync } from "./ReportAction";

import dayjs from "dayjs";
import { getQualityNameAsync } from "../stockbatch/stockBatchAction";

const { Option } = Select;

const Report: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const [moduleValue, setModuleValue] = useState<string>("");
  const [isShowModule, setIsShowModule] = useState<boolean>(false);

  const { data, isLoading } = useAppSelector((state: any) => state.report);
  const { masterData } = useAppSelector((state: any) => state.party);
  const { partyNameData } = useAppSelector((state: any) => state.quality);
  const { qualityData } = useAppSelector((state: any) => state.stock);

  useEffect(() => {
    dispatch(getMasterAsync());
    dispatch(getPartyNameAsync());
    dispatch(fetchQualityCodeAsync());
  }, []);
  useEffect(() => {
    if (moduleValue === "" || moduleValue === undefined) {
      setIsShowModule(false);
    }
  }, [moduleValue]);

  useEffect(() => {
    if (data !== null) {
      // eslint-disable-next-line @typescript-eslint/non-nullable-type-assertion-style
      const printWindow = window.open() as Window;
      if (printWindow !== null) {
        printWindow.document.write(`
        <html>
           <head>
             <title>Print</title>
           </head>
           <body>
             <embed src="data:application/pdf;base64,${data}" type="application/pdf" style="width: 100%; height: 100vh;" />
           </body>
         </html>
       `);
        printWindow.document.close();
      } else {
        console.error("Failed to open a new window");
      }
      form.resetFields();
      setModuleValue("");
      setIsShowModule(false);
      dispatch(resetReportAction());
    }
  }, [data]);

  const onFinish = (values: any): void => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const startDate = dayjs(values.startDate).format("YYYY-MM-DD");
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const endDate = dayjs(values.endDate).format("YYYY-MM-DD");
    try {
      let action;
      if (moduleValue === "sales") {
        action = reportSalesAsync;
      } else if (moduleValue === "rfSales") {
        action = reportSalesAsync;
      } else if (moduleValue === "inward") {
        action = reportInwardAsync;
      } else if (moduleValue === "legureSummery") {
        action = fetchLegureSummaryAsync;
      } else if (moduleValue === "legure") {
        action = fetchLegureAsync;
      } else if (moduleValue === "GstReqistration") {
        action = fetchGstRegistrationAsync;
      } else {
        action = fetchPendingReportAsync;
      }

      const data: any = {
        partyName: values.partyName,
        qualityCode: values.qualityCode,
        masterName: values.masterName,
        startDate,
        endDate,
      };

      if (moduleValue === "sales") {
        data.type = "INV";
      } else if (moduleValue === "rfSales") {
        data.type = "RF";
      }

      dispatch(action(data));
    } catch (error) {
      console.error("API call failed:", error);
    }
  };

  const handleModuleType = (selectedValues: any): void => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setModuleValue(selectedValues);
    setIsShowModule(true);
  };

  const clearModuleValue = (): void => {
    setModuleValue(""); // Update moduleValue state
    setIsShowModule(false); // Update isShowModule state
  };
  const clearPartyModule = (_value?: any, _option?: any): void => {
    // Clear any relevant state or perform necessary actions
    form.setFieldsValue({
      qualityCode: "", // Clearing the qualityCode field, for example
    });
  };

  const handleSelectChangeParty = (selectedValues: any): void => {
    const qualityId = partyNameData.filter((item: any) => {
      return item.id === selectedValues;
    });
    if (qualityId.length !== 0) {
      dispatch(getQualityNameAsync(qualityId[0].id));
      form.setFieldsValue({
        qualityId: [],
        masterDataId: [],
      });
    }
  };

  return (
    <div>
      <Form layout="vertical" form={form} onFinish={onFinish}>
        <Row
          gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label={"Module Type"} name="moduleType">
              <Select
                showSearch
                allowClear
                autoClearSearchValue
                onClear={clearModuleValue}
                placeholder="Select a module"
                onChange={handleModuleType}
              >
                {[
                  "sales",
                  "rfSales",
                  "pending",
                  "GstReqistration",
                  "inward",
                  "legureSummery",
                  "legure",
                ].map((option) => (
                  <Option key={option} value={option}>
                    {option}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
        </Row>

        {isShowModule && (
          <Row
            gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item label="Party Name" name="partyName">
                <Select
                  showSearch
                  allowClear={true}
                  autoClearSearchValue={true}
                  placeholder="Select an option"
                  optionFilterProp="children"
                  onClear={clearPartyModule}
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
                  onChange={handleSelectChangeParty}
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
              <Form.Item label="Quality Name" name="qualityCode">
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
                  {qualityData.map((option: any) => (
                    <Option key={option.id} value={option.qualityCode}>
                      {option.qualityCode}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item label="Master Name" name="masterName">
                <Select
                  showSearch
                  allowClear={true}
                  autoClearSearchValue={true}
                  placeholder="Select an option"
                  optionFilterProp="children"
                  filterOption={(input: any, option: any) =>
                    option.children
                      .toLowerCase()
                      .indexOf(input.toLowerCase()) >= 0
                  }
                >
                  {masterData.map((option: any) => (
                    <Option key={option.id} value={option.masterName}>
                      {option.masterName}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item
                label="Start Date"
                name="startDate"
                rules={[
                  {
                    required: true,
                    message: "Please select start date",
                  },
                ]}
              >
                <DatePicker className="w-full" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={8} md={8} lg={8}>
              <Form.Item
                label="End Date"
                name="endDate"
                rules={[
                  {
                    required: true,
                    message: "Please select end date",
                  },
                ]}
              >
                <DatePicker className="w-full" />
              </Form.Item>
            </Col>
          </Row>
        )}
        <Space wrap className="btn-group">
          <Button type="primary" htmlType="submit" disabled={isLoading}>
            {isLoading === true ? "Loading" : "Save"}
          </Button>
          <Button>Cancel</Button>
        </Space>
      </Form>
    </div>
  );
};

export default Report;
