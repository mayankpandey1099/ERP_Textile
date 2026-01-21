import React, { useEffect, useState } from "react";
import { Form, Input, Row, Col, Table, Button, Space } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import {
  getFinishMtrActionEmpty,
} from "./slice";
import FinishModal from "./FinishModal";
import { deleteFinishMtrAsync, finishMtrAsync } from "./finishMeterAction";

const FinishMeter: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const [dataSource, setDataSource] = useState([]);
  const [tableValue, setTableValue] = useState<any>([]);
  const [lotNumber, setLotNumber] = useState("");
  const [fGsm, setFgsm] = useState("");
  const [fWidth, setFWidth] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [focusRow, setFocusRow] = useState(-1);

  const { data, postsucess, deletesucess } = useAppSelector(
    (state: any) => state.finishMtr
  );
  const filteredArray = tableValue.filter(
    (item: any) =>
      item.finishMtr !== null &&
      item.finishMtr !== "" &&
      typeof item.finishMtr !== "number"
  );

  useEffect(() => {
    dispatch(getFinishMtrActionEmpty());
  }, []);

  const onFinish = (): void => {
    try {
      if (lotNumber !== "") {
        dispatch(finishMtrAsync(lotNumber));
      }
    } catch (error) {
      console.error("API call failed:", error);
    }
  };

  const handleInputChange = (data: any, value: any): void => {
    setTableValue((prevData: any) =>
      prevData.map((item: any) =>
        item.id === data.id ? { ...item, finishMtr: value } : item
      )
    );
  };

  useEffect(() => {
    if (deletesucess === true && lotNumber !== "") {
      dispatch(finishMtrAsync(lotNumber));
      setIsModalVisible(false);
    }
  }, [deletesucess]);

  useEffect(() => {
    if (postsucess === true) {
      setIsModalVisible(false);
      setLotNumber("");
      form.setFieldsValue({
        lotNo: "",
      });
      setTableValue([]);
    }
  }, [postsucess]);

  const handleKeyDown = (e: any, currentIndex: number): void => {
    if (e.key === "Enter") {
      const nextIndex = currentIndex + 1;
      setFocusRow(nextIndex);
    }
  };

  useEffect(() => {
    if (focusRow !== -1) {
      const input = document.getElementById(`${focusRow}-finish`);
      if (input !== null) {
        input.focus();
      }
      setFocusRow(-1);
    }
  }, [focusRow]);

  const updateTable = (): void => {
    const dataSourceCopy = data?.batchData?.map((data: any, index: number) => {
      return {
        key: `form-${index}`,
        ...data,
        finishMtr:
          data.finishMtr === null ? (
            <input
              id={`${index}-finish`}
              className="finish-meter-input"
              type="text"
              onChange={(e) => {
                handleInputChange(data, e.target.value);
              }}
              onKeyDown={(e) => {
                handleKeyDown(e, index);
              }}
            />
          ) : (
            data.finishMtr
          ),
      };
    });
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setDataSource(dataSourceCopy);
    form.setFieldsValue({
      unit: data.unit,
      f_gsm: data.f_gsm,
      f_width: data.f_width
    })
  };

  useEffect(() => {
    updateTable();
    if (data?.batchData?.length > 0) {
      setTableValue(data.batchData);
    }
    setFocusRow(0);
  }, [data]);

  const columns = [
    {
      title: "Action",
      dataIndex: "action",
      key: "action",
      width: 60,
      align: 'center' as 'center',
      render: (_: any, record: any) => (
        <DeleteOutlined className="!h-8 !w-8 flex items-center justify-center border border-color3 rounded-md mx-auto cursor-pointer"
          onClick={() => {
            dispatch(deleteFinishMtrAsync(record.id));
          }}
        />
      ),
    },
    {
      title: "Taka Number",
      dataIndex: "takaNo",
      key: "takaNo",
    },
    {
      title: "Lot Number",
      dataIndex: "lotNo",
      key: "lotNo",
    },
    {
      title: "P Challan Number",
      dataIndex: "pChallan",
      key: "pChallan",
    },
    {
      title: "Meter",
      dataIndex: "mtr",
      key: "mtr",
    },
    {
      title: "Weight",
      dataIndex: "wt",
      key: "wt",
    },
    {
      title: data?.unit?.toUpperCase() === "WEIGHT" ? "finish weight" : "Finish meter",
      dataIndex: "finishMtr",
      key: "finishMtr",
      align: 'center' as 'center',
    },
  ];

  return (
    <div>
      <Form layout="vertical" form={form} initialValues={{ lotNo: "", unit: "" }}>
        <Row
          gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }} >
          <Col xs={24} sm={8} md={8} lg={6}>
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
          <Col xs={24} sm={8} md={8} lg={6}>
            <Form.Item
              label="Unit"
              name="unit"
            >
              <Input
                disabled
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={6}>
            <Form.Item
              label="F GSM"
              name="f_gsm"
            >
              <Input
                value={fGsm}
                type="number"
                onChange={(e) => {
                  setFgsm(e.target.value);
                }}
                placeholder="F Gsm"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={6}>
            <Form.Item
              label="F Width"
              name="f_width"
            >
              <Input
                value={fWidth}
                type="number"
                onChange={(e) => {
                  setFWidth(e.target.value);
                }}
                placeholder="F Width"
              />
            </Form.Item>
          </Col>
        </Row>
        <div>
          <Table dataSource={dataSource} columns={columns} pagination={false} bordered size="small"/>
        </div>
      </Form>
      <Space wrap className="btn-group mt-3">
        <Button
          type="primary"
          htmlType="submit"
          onClick={() => {
            if(filteredArray.length > 0){
              setIsModalVisible(true);
            }
          }}
          disabled={filteredArray?.length === 0}
        >
          Submit
        </Button>
        <Button>Cancel</Button>
      </Space>
      {isModalVisible && (
        <FinishModal
          filteredArray={filteredArray}
          isModalVisible={isModalVisible}
          fGsm={fGsm}
          fWidth={fWidth}
          setIsModalVisible={setIsModalVisible}
          unit={data?.unit}
        />
      )}
    </div>
  );
};

export default FinishMeter;
