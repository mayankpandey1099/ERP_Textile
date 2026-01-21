import React, { useEffect, useState } from "react";
import { Form, Input, Row, Col, Table, Button, Space } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getFinishMtrActionEmpty} from "./slice";
import BillGeneratedModal from "./BillGenerateModal";
import { deleteFinishMtrAsync, finishMtrAsync } from "./finishMeterAction";

const BillGenerated: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const [dataSource, setDataSource] = useState([]);
  const [tableValue, setTableValue] = useState<any>([]);
  const [lotNumber, setLotNumber] = useState("");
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
      render: (_: any, record: any) => (
        <DeleteOutlined
          className="cursor-pointer"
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
      style: { padding: "5px" },
    },
    {
      title: "Lot Number",
      dataIndex: "lotNo",
      key: "lotNo",
      style: { padding: "5px" },
    },
    {
      title: "P Challan Number",
      dataIndex: "pChallan",
      key: "pChallan",
      style: { padding: "5px" },
    },
    {
      title: "Meter",
      dataIndex: "mtr",
      key: "mtr",
      style: { padding: "5px" },
    },
    {
      title: "Weight",
      dataIndex: "wt",
      key: "wt",
      style: { padding: "5px" },
    },
    {
      title: data?.unit?.toUpperCase() === "WEIGHT" ? "finish weight" : "Finish meter",
      dataIndex: "finishMtr",
      key: "finishMtr",
      style: { padding: "5px" },
    },
  ];

  return (
    <div>
      <Form layout="vertical" form={form} initialValues={{ lotNo: "", unit: "" }}>
        <Row
          gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}
          className="bg-gray-custom border border-color3 rounded-lg shadow-md p-4"   //color3: "#d9d9d9" 
        >
          <Col xs={24} sm={8} md={8} lg={6}>
            <Form.Item
              label="Lot Number"
              required
              name="lotNo"
              rules={[{ required: true, message: "Please input Lot Number!" }]}
            >
              <Input
                size="large"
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
                size="large"
                disabled
              />
            </Form.Item>
          </Col>
        </Row>
        <div
          className="border border-color3 rounded-lg shadow-md p-4 mt-5 w-full"
        >
          <Table dataSource={dataSource} columns={columns} pagination={false} />
        </div>
      </Form>
      <Space wrap className="btn-group mt-5">
        <Button
          type="primary"
          htmlType="submit"
          onClick={() => {
            setIsModalVisible(true);
          }}
        >
          Submit
        </Button>
        <Button>Cancel</Button>
      </Space>
      {isModalVisible && (
        <BillGeneratedModal
          filteredArray={filteredArray}
          isModalVisible={isModalVisible}
          setIsModalVisible={setIsModalVisible}
          unit={data?.unit}
        />
      )}
    </div>
  );
};

export default BillGenerated;