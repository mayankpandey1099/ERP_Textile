import React, { useEffect, useState } from "react";
import {
  Form,
  Input,
  Row,
  Col,
  Select,
  Checkbox,
  Table,
  Space,
  Button,
} from "antd";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getDispatchActionAsync, postDispatchActionAsync, fetchPreviewDataAsync } from "./DispatchAction";
import { resetGetDispatchAction, resetPostDispatchAction, clearPreviewData } from "./slice";
import { toast } from "react-toastify";
import PreviewModal from "./PreviewModal";
import { ApiStatus } from "../jetSequence/slice";
import { showErrorMessage } from "../../utils/toastUtils";
import { getPartyNameAsync } from "../quality/QualityAction";

interface TableData {
  lotNo: number;
  rate: number;
  pchallanRef: any;
  stockId: any;
  qualityId: any;
}

const { Option } = Select;

const columns = [
  {
    title: "Select",
    dataIndex: "select",
    key: "select",
  },
  {
    title: "Lot No",
    dataIndex: "lotNo",
    key: "lotNo",
  },
  {
    title: "PChallan",
    dataIndex: "pChallan",
    key: "pChallan",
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
  {
    title: "Quality Code",
    dataIndex: "qualityCode",
    key: "qualityCode",
  },
  {
    title: "Quality Name",
    dataIndex: "qualityName",
    key: "qualityName",
  },
  {
    title: "Total Pcs",
    dataIndex: "pcs",
    key: "pcs",
  },
  {
    title: "Total Finish",
    dataIndex: "finishMtr",
    key: "finishMtr",
  },
  {
    title: "Unit",
    dataIndex: "billingUnit",
    key: "billingUnit",
  },
  {
    title: "Rate",
    dataIndex: "rate",
    key: "rate",
  },
];

const Dispatch: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const [tableValue, setTableValue] = useState<any>([]);
  const [showAnotherField, setAnotherField] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [dataSource, setDataSource] = useState<any>(null);
  const { partyNameData } = useAppSelector((state: any) => state.quality);
  const {
    data,
    postData,
    postIsLoading,
    previewData,
    previewStatus,
    previewError,
  }: { data: any; postData: string; postIsLoading: any; previewData: any; previewStatus: any, previewError: any } = useAppSelector(
    (state: any) => state.dispatch,
  );
  const [selectedNumbers, setSelectedNumbers] = useState<TableData[]>([]);
  const maxNumberInObject = 30;
  const maxSelectedCheckboxes = 4;


  const handleCancel = (): void => {
    dispatch(clearPreviewData());
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (previewStatus === ApiStatus.success) {
      setIsModalOpen(true);
    }
    if (previewStatus === ApiStatus.error) {
      showErrorMessage(previewError as string);
    }
    },[previewStatus, previewData]);

  const onFinish = (values: any): void => {
    if (selectedNumbers.length === 0) {
      toast.error("Select atleast one item!", {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
    } else {
      // if (result) {
      const dataValue = selectedNumbers.filter((obj, index, arr) => {
        return !arr.slice(0, index).some((item) => item.lotNo === obj.lotNo);
      });

      const changesValue = dataValue.map((item: any) => {
        return { ...item, lotNo: item.lotNo.toString() };
      });

      const data = {
        ...values,
        batchAndStockIdList: changesValue,
        percentageDiscount: Number(values.percentageDiscount),
      };
      setDataSource(data);
      dispatch(fetchPreviewDataAsync(data));
    }
  };
  
  const onSubmit = (): void => {
    if (dataSource !== null) {
      dispatch(postDispatchActionAsync(dataSource));
    }
  };

  useEffect(() => {
    if (postData !== null) {
      // eslint-disable-next-line @typescript-eslint/non-nullable-type-assertion-style
      const printWindow = window.open() as Window;
      if (printWindow !== null) {
        printWindow.document.write(`
        <html>
           <head>
             <title>Print</title>
           </head>
           <body>
             <embed src="data:application/pdf;base64,${postData}" type="application/pdf" style="width: 100%; height: 100vh;" />
           </body>
         </html>
       `);
        printWindow.document.close();
      } else {
        console.error("Failed to open a new window");
      }
      setTableValue([]);
      setSelectedNumbers([]);
      form.resetFields();
      setAnotherField(false);
      dispatch(resetPostDispatchAction());
      dispatch(clearPreviewData());
      setIsModalOpen(false);
    }
  }, [postData]);

  useEffect(() => {
    dispatch(getPartyNameAsync()); 
    dispatch(resetGetDispatchAction());
    dispatch(resetPostDispatchAction());
  }, []);

  useEffect(() => {
    setTableValue(data);
  }, [data]);

  const handleSelectChange = (selectedValues: any): void => {
    if (selectedValues !== undefined) {
      dispatch(getDispatchActionAsync(selectedValues));
      setAnotherField(true);
    } else {
      setAnotherField(false);
    }
  };

  const handleInputChange = (data: any, value: any): void => {
    setTableValue((prevData: any) =>
      prevData.map((item: any) =>
        item.lotNo === data.lotNo ? { ...item, rate: value } : item,
      ),
    );
  };

  const handleInputEnter = (e: any): void => {
    e.preventDefault();
  };

  const handleCheckboxKeyPress = (e: any): void => {
    if (e.key === "Enter") {
      e.preventDefault();
    }
  };

  const handleCheckboxChange = (lotNo: number, data: any): void => {
    const selectedNumberIndex = selectedNumbers.findIndex(
      (pcs: any) => pcs.lotNo === lotNo,
    );

    if (selectedNumberIndex !== -1) {
      const updatedSelectedNumbers = [...selectedNumbers];
      updatedSelectedNumbers.splice(selectedNumberIndex, 1);
      const remainingObjects = updatedSelectedNumbers.filter(
        (pcs: any) => pcs.lotNo !== lotNo,
      );

      setSelectedNumbers(remainingObjects);
    } else {
      if (selectedNumbers.length < maxSelectedCheckboxes) {
        const numberToAdd = tableValue.find((pcs: any) => pcs.lotNo === lotNo);

        if (numberToAdd !== undefined) {
          if (
            selectedNumbers.length === 3 &&
            numberToAdd.pcs >= maxNumberInObject
          ) {
            return;
          }

          if (numberToAdd.pcs > maxNumberInObject) {
            const remainingObject: TableData = {
              lotNo,
              rate: +data.rate,
              pchallanRef: data.pChallan,
              stockId: data.id,
              qualityId: data.qualityId,
            };
            setSelectedNumbers([
              ...selectedNumbers,
              {
                lotNo,
                rate: +data.rate,
                pchallanRef: data.pChallan,
                stockId: data.id,
                qualityId: data.qualityId,
              },
              remainingObject,
            ]);
          } else {
            const updatedSelectedNumbers = [
              ...selectedNumbers,
              {
                lotNo: data.lotNo,
                rate: +data.rate,
                pchallanRef: data.pChallan,
                stockId: data.id,
                qualityId: data.qualityId,
              },
            ];
            setSelectedNumbers(updatedSelectedNumbers);
          }
        }
      }
    }
  };

  const dataSourceValue = tableValue?.map((data: any, index: number) => {
    const isCheckboxSelected = selectedNumbers.some(
      (pcs: any) => pcs.lotNo === data.lotNo,
    );
    return {
      key: `form-${index}`,
      ...data,
      select: (
        <input
          className="user-checkbox"
          type="checkbox"
          checked={selectedNumbers.some((pcs: any) => pcs.lotNo === data.lotNo)}
          onChange={() => {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            handleCheckboxChange(data.lotNo, data);
          }}
        />
      ),
      rate: isCheckboxSelected ? (
        data.rate
      ) : (
        <input
          className="dispatch-input"
          type="text"
          value={data.rate}
          onChange={(e) => {
            handleInputChange(data, e.target.value);
          }}
        />
      ),
    };
  });

  return (
    <div>
      <Form
        layout="vertical"
        form={form}
        onFinish={onFinish}
        initialValues={{ percentageDiscount: 0 }}
      >
        <Row
          gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }} align='bottom'>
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
                allowClear
                autoClearSearchValue
                placeholder="Select an option"
                optionFilterProp="children"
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
                onChange={handleSelectChange}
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
          {showAnotherField && (
            <>
              <Col xs={24} sm={8} md={8} lg={4}>
                <Form.Item
                  label="Discount %"
                  required
                  name="percentageDiscount"
                  rules={[
                    { required: true, message: "Please input a discount!" },
                  ]}
                >
                  <Input
                    placeholder="Discount"
                    onPressEnter={handleInputEnter}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={8} md={8} lg={4}>
                <Form.Item label="Remarks" name="remarks">
                  <Input
                    placeholder="Remarks"
                    onPressEnter={handleInputEnter}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={8} md={8} lg={4}>
                <Form.Item
                  label="Delivery Mode"
                  required
                  name="deliveryMode"
                  rules={[
                    {
                      required: true,
                      message: "Please select a delivery mode!",
                    },
                  ]}
                >
                  <Select
                    placeholder="Select an option"
                    optionFilterProp="children"
                  >
                    <Option key="1" value="Hand Delivery">
                      Hand Delivery
                    </Option>
                    <Option key="2" value="Tempo Delivery">
                      Tempo Delivery
                    </Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} sm={8} md={8} lg={2} >
                <Form.Item
                  name="rfInvoiceFlag"
                  valuePropName="checked"
                  initialValue={false}
                >
                  <Checkbox onKeyPress={handleCheckboxKeyPress}>is RF</Checkbox>
                </Form.Item>
              </Col>
              <Col xs={24} sm={8} md={8} lg={4} >
                <Form.Item
                  name="einvoice"
                  valuePropName="checked"
                  initialValue={true}
                >
                  <Checkbox onKeyPress={handleCheckboxKeyPress}>
                    E-Invoice
                  </Checkbox>
                </Form.Item>
              </Col>
            </>
          )}
        </Row>
        {showAnotherField && (
          <div >
            <Table
              dataSource={dataSourceValue}
              columns={columns}
              pagination={false}
            />
          </div>
        )}
        {showAnotherField && (
          <Space wrap className="btn-group mt-3">
            <Button type="primary" htmlType="submit" disabled={postIsLoading}>
              {postIsLoading === true ? "Loading" : "Preview"}
            </Button>
            <Button>Cancel</Button>
          </Space>
        )}
      </Form>

      {isModalOpen && <PreviewModal isModalOpen={isModalOpen} handleDispatchSubmit={onSubmit}
          handleCancel={handleCancel}/>}
    </div>
  );
};

export default Dispatch;
