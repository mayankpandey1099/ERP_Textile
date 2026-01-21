import {
  Row,
  Col,
  Select,
  Input,
  Checkbox,
  Form,
  Table,
  Space,
  Button,
  AutoComplete,
} from "antd";
import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getPartyNameAsync } from "../quality/QualityAction";
import { DeleteOutlined } from "@ant-design/icons";
import { clearInvoice, createInvoice, fetchInvoiceCategory } from "./slice";
import { ApiStatus } from "../jetSequence/slice";
import "./ManualInvoice.module.css";
import { getQualityNameAsync } from "../stockbatch/stockBatchAction";

const { Option } = Select;

const initialTotalData = {
  discount: 0,
  taxAmt: 0,
  assAmt: 0,
  CGST: 0,
  SGST: 0,
  IGST: 0,
  netAmt: 0,
};

const ManualInvoice: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const [showAnotherField, setAnotherField] = useState(false);
  const [data, setData] = useState<any>([]);
  const [count, setCount] = useState<number>(0);
  const [totaldata, setTotalData] = useState<any>(initialTotalData);
  const [selectedDiscount, setSetselectedDiscount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [selectGst, setSelectGst] = useState(5);
  const [items] = useState([
    "Textile JobWork",
    "Space Utilization for digital printing m/c",
    "Teated FR Coat Fabric",
    "Textile Fabric",
  ]);
  const { partyNameData } = useAppSelector((state: any) => state.quality);
  const { invoice, invoiceStatus, invoiceCategory } = useAppSelector(
    (state: any) => state.generalInvoice,
  );

  useEffect(() => {
    dispatch(getPartyNameAsync());
  }, []);

  const handleSelectChange = (selectedValues: any): void => {
    if (selectedValues !== undefined) {
      setAnotherField(true);
      setData([]);
      setCount(1);
      dispatch(getQualityNameAsync(selectedValues) as any);
      dispatch(fetchInvoiceCategory() as any);
    } else {
      setAnotherField(false);
      setData([]);
      setCount(1);
      form.resetFields();
    }
  };

  useEffect(() => {
    if (data.length > 0) {
      const arrayModified = data.map((item: any) => {
        const taxAmt = +(+item.taxAmt).toFixed(2);
        const discountCal = +selectedDiscount;
        const discount = +((taxAmt * discountCal) / 100).toFixed(2);
        const assAmt = +(taxAmt - discount).toFixed(2);
        const CGST = +((assAmt * (selectGst / 2)) / 100).toFixed(2);
        const SGST = +((assAmt * (selectGst / 2)) / 100).toFixed(2);
        const IGST = +((assAmt * selectGst) / 100).toFixed(2);
        const netAmt = +(assAmt + IGST).toFixed(2);

        return {
          ...item,
          taxAmt,
          discountCal,
          discount,
          assAmt,
          CGST,
          SGST,
          IGST,
          netAmt,
        };
      });

      setData(arrayModified);
    }
  }, [selectedDiscount]);

  const handleInputEnter = (e: any): void => {
    e.preventDefault();
  };

  const handleCheckboxKeyPress = (e: any): void => {
    if (e.key === "Enter") {
      e.preventDefault();
    }
  };

  const columns = [
    {
      title: "S.No",
      dataIndex: "key",
      render: (_: any, _record: any, index: any) => index + 1,
    },
    {
      title: "Quality",
      dataIndex: "qualityId",
      width: 250,
      render: (_: any, record: any) => (
        <AutoComplete
          value={record.item}
          placeholder="Item Name"
          className="w-[100%]"
          allowClear
          onChange={(value: string) => {
            handleInputChange(record.key, "qualityId", value || "");
          }}
          onSelect={(value: string) => {
            handleInputChange(record.key, "qualityId", value);
          }}
          filterOption={(inputValue: string, option: any) =>
            option.value.toLowerCase().includes(inputValue.toLowerCase())
          }
          options={items.map((item) => ({ value: item }))}
        />
      ),
    },
    {
      title: "HSN",
      dataIndex: "hsn",
      render: (_: any, record: any) => (
        <Input
          value={record.hsn}
          onChange={(e: any) => {
            handleInputChange(record.key, "hsn", e.target.value);
          }}
        />
      ),
    },
    {
      title: "Order Qn.",
      dataIndex: "quantity",
      render: (_: any, record: any) => (
        <Input
          value={record.quantity}
          type="number"
          onChange={(e: any) => {
            const value = e.target.value;
            if (/^\d*\.?\d{0,3}$/.test(value) || value === "") {
              let newValue = value;
              if (!value.includes('.') && value.startsWith("0") && !isNaN(Number(value))) {
                newValue = value.replace(/^0+/, '');
              }
              handleInputChange(record.key, "quantity", newValue);
            }
          }}
        />
      ),
    },
    {
      title: "Unit",
      dataIndex: "unit",
      width: 130,
      render: (_: any, record: any) => (
        <Select
          value={record.unit}
          className="w-full"
          onChange={(value) => {
            handleInputChange(record.key, "unit", value);
          }}
        >
          <Option value="">NONE</Option>
          <Option value="meter">METER</Option>
          <Option value="weight">WEIGHT</Option>
          <Option value="nos">NOS</Option>
          <Option value="PRS">PAIRS</Option>
        </Select>
      ),
    },
    {
      title: "Rate",
      dataIndex: "rate",
      render: (_: any, record: any) => (
        <Input
          value={record.rate}
          type="number"
          onChange={(e: any) => {
            const value = e.target.value;
            if (/^\d*\.?\d{0,2}$/.test(value) || value === "") {
              let newValue = value;
              if (!value.includes('.') && value.startsWith("0") && !isNaN(Number(value))) {
                newValue = value.replace(/^0+/, '');
              }
              handleInputChange(record.key, "rate", newValue);
            }
          }}
        />
      ),
    },
    {
      title: "Dis %",
      dataIndex: "discount",
      width: 100,
      render: (_: any, record: any) => (
        <Input
          value={record.discountCal}
          disabled
          type="number"
          onChange={(e: any) => {
            handleInputChange(record.key, "discountCal", e.target.value);
          }}
        />
      ),
    },
    {
      title: "Tax Amt",
      dataIndex: "taxAmt",
      render: (_: any, record: any) => (
        <Input
          type="text"
          value={record.taxAmt}
          onChange={(e: any) => {
            const value = e.target.value;
            if (/^\d*\.?\d{0,2}$/.test(value) || value === "") {
              let newValue = value;
              if (!value.includes('.') && value.startsWith("0") && !isNaN(Number(value))) {
                newValue = value.replace(/^0+/, '');
              }
              handleInputChange(record.key, "taxAmt", newValue);
            }
          }}
        />
      ),
    },
    {
      title: "Action",
      dataIndex: "action",
      render: (_: any, record: any) => (
        <Space>
          <Button
            icon={<DeleteOutlined />}
            onClick={() => {
              handleDeleteRow(record.key);
            }}
          />
        </Space>
      ),
    },
  ];

  const handleAddRow = (e: any): void => {
    form
      .validateFields()
      .then(() => {
        e.preventDefault();
        const newData = [
          ...data,
          {
            key: count,
            qualityId: "",
            assAmt: 0,
            hsn: "",
            quantity: "0",
            unit: "",
            rate: "0",
            discountCal: `${selectedDiscount}`,
            discount: 0,
            taxAmt: "0",
            remark: "",
            CGST: 0,
            SGST: 0,
            netAmt: 0,
          },
        ];
        setCount(count + 1);
        setData(newData);
      })
      .catch((errorInfo) => {
        console.log("Validation Failed:", errorInfo);
      });
  };

  const handleDeleteRow = (key: any): void => {
    const newData = data.filter((item: any) => item.key !== key);

    setData(newData);

    if (newData.length === 0) {
      setCount(0);
      setData([]);
    }
  };

  const handleInputChange = (key: any, dataIndex: any, value: any): void => {
    const newData = data.map((item: any) => {
      if (item.key === key) {
        if (dataIndex === "qualityId") {
          return {
            ...item,
            [dataIndex]: value,
          };
        } else if (dataIndex === "hsn") {
          return {
            ...item,
            [dataIndex]: value,
          };
        } else if (dataIndex === "unit") {
          return {
            ...item,
            [dataIndex]: value,
          };
        } else if (
          dataIndex === "quantity" ||
          dataIndex === "discountCal" ||
          dataIndex === "taxAmt" ||
          dataIndex === "rate"
        ) {
          const numericValue = value === "" ? 0 : parseFloat(value) || 0;
          const taxAmt =
            dataIndex === "taxAmt"
              ? numericValue
              : dataIndex === "quantity"
                ? numericValue * (parseFloat(item.rate) || 0)
                : dataIndex === "rate"
                  ? (parseFloat(item.quantity) || 0) * numericValue
                  : parseFloat(item.taxAmt) || 0;
          const discountCal = dataIndex === "discountCal" ? +value : selectedDiscount;
          const discount = +((taxAmt * discountCal) / 100).toFixed(2) || 0;
          const assAmt = +(taxAmt - discount).toFixed(2);
          const CGST = +((assAmt * (selectGst / 2)) / 100).toFixed(2);
          const SGST = +((assAmt * (selectGst / 2)) / 100).toFixed(2);
          const IGST = +((assAmt * selectGst) / 100).toFixed(2);
          const netAmt = +(assAmt + IGST).toFixed(2);
          return {
            ...item,
            quantity: dataIndex === "quantity" ? value || 0 : item.quantity,
            taxAmt: dataIndex === "taxAmt" ? value || 0 : parseFloat(taxAmt.toFixed(2)),
            rate: dataIndex === "rate" ? value || 0 : item.rate,
            discountCal,
            discount,
            assAmt,
            CGST,
            SGST,
            IGST,
            netAmt,
          };
        }
      }
      return item;
    });
    setData(newData);
  };

  useEffect(() => {
    if (data.length === 0) return;

    const sumObject = data.reduce(
      // eslint-disable-next-line array-callback-return
      (acc: any, obj: any) => {
        const taxAmt = parseFloat(obj.taxAmt) || 0;
        if (taxAmt !== 0) {
          acc.discount += +obj.discount;
          acc.taxAmt += taxAmt.toFixed(2);
          acc.assAmt += +obj.assAmt.toFixed(2);
          acc.CGST += +obj.CGST.toFixed(2);
          acc.SGST += +obj.SGST.toFixed(2);
          acc.IGST += +obj.IGST.toFixed(2);
          acc.netAmt += +obj.netAmt.toFixed(2);
          return acc;
        }
      },
      {
        discount: 0,
        taxAmt: 0,
        assAmt: 0,
        CGST: 0,
        SGST: 0,
        IGST: 0,
        netAmt: 0,
      },
    );
    setTotalData(sumObject);
  }, [data, selectGst]);

  const onFinish = (values: any): any => {
    const dispatchMast = {
      ...values,
      ...totaldata,
      dispatchDataList: data,
      taxAmt: parseFloat(totaldata.taxAmt)
    };
    dispatch(createInvoice(dispatchMast) as any);
    setIsLoading(true);
  };

  useEffect(() => {
    if (invoiceStatus === ApiStatus.success) {
      // eslint-disable-next-line @typescript-eslint/non-nullable-type-assertion-style
      const printWindow = window.open() as Window;
      if (printWindow !== null) {
        printWindow.document.write(`
        <html>
           <head>
             <title>Print</title>
           </head>
           <body>
             <embed src="data:application/pdf;base64,${invoice}" type="application/pdf" style="width: 100%; height: 100vh;" />
           </body>
           </html>
           `);
        printWindow.document.close();
      } else {
        console.error("Failed to open a new window");
      }
      form.resetFields();
      setAnotherField(false);
      setData([]);
      setCount(1);
      form.resetFields();
      setSetselectedDiscount(0);
      dispatch(clearInvoice());
      setIsLoading(false);
    } else if (invoiceStatus === ApiStatus.error) {
      setIsLoading(false);
    }
  }, [invoice, invoiceStatus]);

  return (
    <>
      <Form
        layout="vertical"
        form={form}
        initialValues={{ percentageDiscount: 0 }}
        onFinish={onFinish}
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
                    type="number"
                    onChange={(e) => {
                      setSetselectedDiscount(+e.target.value);
                    }}
                    onPressEnter={handleInputEnter}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={8} md={8} lg={8}>
                <Form.Item label="Remarks" name="remarks">
                  <Input
                    placeholder="Remarks"
                    onPressEnter={handleInputEnter}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={8} md={8} lg={6}>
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
                    <Option key="3" value="none">
                     NONE
                    </Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} sm={8} md={8} lg={8}>
                <Form.Item
                  label="Invoice Type"
                  required
                  name="invoiceType"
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
                    {invoiceCategory.map((option: any) => (
                      <Option key={option.id} value={option.categroy}>
                        {option.category}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col xs={24} sm={8} md={8} lg={4}>
                <Form.Item
                  label="GST"
                  required
                  name="gst"
                  rules={[
                    {
                      required: true,
                      message: "Please add GST!",
                    },
                  ]}
                >
                  <Input
                    placeholder="gst"
                    type="number"
                    onChange={(e) => {
                      setSelectGst(+e.target.value);
                    }}
                    onPressEnter={handleInputEnter}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={8} md={8} lg={2} >
                <Form.Item
                  name="rfInvoiceFlag"
                  valuePropName="checked"
                  initialValue={false}
                >
                  <Checkbox onKeyPress={handleCheckboxKeyPress}>OTH</Checkbox>
                </Form.Item>
              </Col>
              <Col xs={24} sm={8} md={8} lg={4}>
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
              <Col xs={24} sm={8} md={8} lg={4}>
                <Form.Item >
                  <Button
                    type="primary"
                    htmlType="submit"
                    onClick={handleAddRow}
                  >
                    Add
                  </Button>
                </Form.Item>
              </Col>
            </>
          )}
        </Row>
        {showAnotherField && (
          <Table
            dataSource={data}
            columns={columns}
            pagination={false}
            bordered
            size="small"
          // rowKey="key"
          />
        )}

        {showAnotherField && (
          <div className="bg-primary p-3 rounded-lg mt-[20px]">
            <Row gutter={[16, 16]} justify="space-between">
              <Col xs={12} sm={8} md={6} lg={4}>
                <div className="text-white font-semibold flex gap-2">
                  <span>Discount:</span>
                  <span>{totaldata?.discount}</span>
                </div>
              </Col>
              <Col xs={12} sm={8} md={6} lg={4}>
                <div className="text-white font-semibold flex gap-2">
                  <span>Tax Amt:</span>
                  <span>
                    {isNaN(parseFloat(totaldata?.taxAmt))
                      ? '0.00'
                      : parseFloat(totaldata?.taxAmt).toFixed(2)}
                  </span>
                </div>
              </Col>
              <Col xs={12} sm={8} md={6} lg={4}>
                <div className="text-white font-semibold flex gap-2">
                  <span>Ass Amt:</span>
                  <span>{totaldata?.assAmt.toFixed(2)}</span>
                </div>
              </Col>
              <Col xs={12} sm={8} md={6} lg={4}>
                <div className="text-white font-semibold flex gap-2">
                  <span>GST @ {selectGst}%:</span>
                  <span>{totaldata?.IGST.toFixed(2)}</span>
                </div>
              </Col>
              <Col xs={24} sm={12} md={6} lg={4}>
                <div className="text-white font-semibold flex gap-2">
                  <span>Net Amt:</span>
                  <span>{Math.round(+(totaldata?.netAmt?.toFixed(2) ?? 0))}</span>
                </div>
              </Col>
            </Row>
          </div>
        )}
        {showAnotherField && (
          <Space wrap className="btn-group mt-5">
            <Button type="primary" htmlType="submit" disabled={isLoading}>
              {isLoading ? "Loading" : "Save"}
            </Button>
          </Space>
        )}
      </Form>
    </>
  );
};

export default ManualInvoice;
