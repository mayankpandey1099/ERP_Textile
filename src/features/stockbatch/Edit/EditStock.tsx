import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { getQualityNameAsync, editStockDataAsync, putStockBatchData } from "../stockBatchAction";
import { Form, Input, Row, Col, Select, Button, Spin, DatePicker } from "antd";
import { getMasterAsync } from "../../party/PartyAction";
import { getPartyNameAsync } from "../../quality/QualityAction";
import "../StockBatch.css";
import EditTable from "./EditTable";
import { ApiStatus } from "../../jetSequence/slice";
import dayjs from "dayjs";

const { Option } = Select;

const EditStock: React.FC = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const idPage = useParams();
  const dispatch = useAppDispatch();
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const [tablesData, setTablesData] = useState<any>([]);

  const { editStockData, qualityData, putLoading, putData, editStockLoading } = useAppSelector(
    (state: any) => state.stock,
  );

  const { masterData } = useAppSelector((state: any) => state.party);
  const { partyNameData } = useAppSelector((state: any) => state.quality);
  const query = new URLSearchParams(location.search);
  const savedPage = query.get("page");

  const groupByPChallan = (array: any): any => {
    const groupedArrays: any = {};
    array.forEach((obj: any, _index: number) => {
      const { lotNo } = obj;
      if (!(lotNo in groupedArrays)) {
        groupedArrays[lotNo] = [];
      }
      groupedArrays[lotNo].push(obj);
    });
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return Object.values(groupedArrays);
  };

  const handleDataChange = (index: number, newData: any): void => {
    const updatedTablesData = [...tablesData];
    updatedTablesData[index] = newData;
    setTablesData(updatedTablesData);
  };

  useEffect(() => {
    if (editStockData !== null && typeof editStockData === "object") {
      dispatch(getQualityNameAsync(editStockData?.party?.id));
      form.setFieldsValue({
        partyId: editStockData?.party?.id,
        qualityId: editStockData?.quality?.id,
        masterDataId: editStockData?.masterData?.id,
        g_gsm: editStockData?.g_gsm,
        g_width: editStockData?.g_width,
        unit: editStockData?.unit,
        fabricValue: editStockData?.fabricValue,
        challanDate: dayjs(editStockData.challanDate)
      });
      const result = groupByPChallan(editStockData?.batchDataList);
      for (let i = 0; i < result.length; i++) {
        let serialNumber = 1;
        for (let j = 0; j < result[i].length; j++) {
          if (typeof result[i][j] === "object" && result[i][j] !== null) {
            if (Object.isExtensible(result[i][j])) {
              result[i][j].serialNumber = serialNumber;
            } else {
              result[i][j] = { ...result[i][j], serialNumber };
            }
            serialNumber++;
          }
        }
      }
      setTablesData(result);
    }
  }, [editStockData]);

  useEffect(() => {
    dispatch(editStockDataAsync(idPage.id));
    dispatch(getMasterAsync());
    dispatch(getPartyNameAsync());
  }, []);

  const handleSelectChangeQuality = (selectedValues: any): void => {
    const selectedOptions = qualityData.filter(
      (option: any) => selectedValues === option.id,
    );
    form.setFieldsValue({
      masterDataId: selectedOptions[0].masterData.id,
    });
  };

  const handleSelectChangeParty = (selectedValues: any): void => {
    dispatch(getQualityNameAsync(selectedValues));
    form.setFieldsValue({
      qualityId: [],
      masterDataId: [],
    });
  };

  const handleInputEnter = (e: any): void => {
    e.preventDefault();
  };

  useEffect(() => {
    if (putData === true) {
      navigate(`/stock-batch/view?page=${savedPage}`);
    }
  }, [putData]);

  const onFinish = (values: any): void => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const modifiedArrays = [].concat(...tablesData);
    dispatch(
      putStockBatchData({
        ...values,
        id: idPage.id,
        batchDataList: modifiedArrays,
      }),
    );
  };

  const onCancel = ()=>{
    navigate(`/stock-batch/view?page=${savedPage}`);
  }

  const totalMeterSum: number = tablesData.reduce(
    (totalSum: number, arr: Array<{ key: number; mtr: number }>) => {
      if (Array.isArray(arr)) {
        return (
          totalSum +
          arr.reduce(
            (sum: number, obj: { mtr: number }) => sum + obj.mtr,
            0,
          )
        );
      } else {
        return totalSum;
      }
    },
    0,
  );

  const totalWeightSum: number = tablesData.reduce(
    (totalSum: number, arr: Array<{ key: number; wt: number }>) => {
      if (Array.isArray(arr)) {
        return (
          totalSum +
          arr.reduce(
            (sum: number, obj: { wt: number }) => sum + +obj.wt,
            0,
          )
        );
      } else {
        return totalSum;
      }
    },
    0,
  );
  const formattedTotalMeterSum: string =
    typeof totalMeterSum === "number" ? totalMeterSum.toFixed(2) : "0.00";
  const formattedTotalWeightSum: string =
    typeof totalWeightSum === "number" ? totalWeightSum.toFixed(2) : "0.00";
  const totalObjectCount = tablesData.reduce(
    (totalCount: number, arr: any) => totalCount + +arr.length,
    0,
  );

  return (
    <>
      {editStockLoading === ApiStatus.loading ? (
        <div className="flex justify-center items-center p-3 m-3 bg-white rounded-lg">
          <Spin size="large" />
        </div>
      ) : editStockLoading === ApiStatus.error ? (
        <div className="flex justify-center items-center p-3 m-3 bg-white rounded-lg text-red-500 font-bold">
          Error loading stock data. Please try again later.
        </div>
      ) : editStockData !== null && typeof editStockData === "object" && (
        <div className="m-3 p-3 bg-white rounded-lg">
          <div className="bg-primary text-white p-3 mb-2 rounded-t-lg">
            <h2 className="mb-0">Challan Details</h2>
          </div>
          <div className="">
            <Form layout="vertical" form={form} onFinish={onFinish}>
              <Row gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
                <Col xs={24} sm={8} md={8} lg={6}>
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
                      onChange={handleSelectChangeParty}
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
                      placeholder="Select an option"
                      optionFilterProp="children"
                      filterOption={(input: any, option: any) =>
                        option.children.toLowerCase().indexOf(input.toLowerCase()) >=
                        0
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
                <Col xs={24} sm={8} md={8} lg={6}>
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
                    <DatePicker className="w-full" disabled />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={8} md={8} lg={6}>
                  <Form.Item
                    label="G GSM"
                    required
                    name="g_gsm"
                    rules={[
                      { required: true, message: "Please input a party g gsm!" },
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
                    label="G width"
                    required
                    name="g_width"
                    rules={[{ required: true, message: "Please input a g width!" }]}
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
                      disabled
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
                <Col xs={24} sm={8} md={8} lg={6} className="flex items-end">
                  <Form.Item className="w-full">
                    <div className="flex justify-end gap-2">
                      <Button type="primary" htmlType="submit" disabled={putLoading}>
                        {putLoading ? "Loading" : "Save"}
                      </Button>
                      <Button type="default" htmlType="button" disabled={putLoading} onClick={onCancel}>
                        Cancel
                      </Button>
                    </div>
                  </Form.Item>
                </Col>
              </Row>
            </Form>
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
          <div
            className="mt-4 gap-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 xl:grid-cols-5 bg-white"
            ref={tableContainerRef}
          >
            {tablesData.map((item: any, index: number) => (
              <div key={item} className="rounded-lg p-2 border border-color3">
                <EditTable
                  indexTable={index}
                  tablesData={tablesData}
                  item={item}
                  onDataChange={handleDataChange}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default EditStock;

