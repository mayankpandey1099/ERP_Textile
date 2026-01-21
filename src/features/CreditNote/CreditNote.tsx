/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Row,
  Col,
  Select,
  Input,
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
import { ApiStatus } from "../jetSequence/slice";
import { clearcreditNote, createCreditNote } from "./slice";

const { Option } = Select;

const CreditNote: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const [showAnotherField, setAnotherField] = useState(false);
  const [data, setData] = useState<any>([]);
  const [count, setCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(false);
  const [selectGst, setSelectGst] = useState(5);
  const { partyNameData } = useAppSelector((state: any) => state.quality);
  // const { qualityData } = useAppSelector((state: any) => state.stock);
  const { creditNote, creditNoteStatus } = useAppSelector(
    (state: any) => state.creditNote,
  );
  const [items] = useState([
    "Discount on sales 3%",
    "Discount on sales 5%",
    "Rate Diff on sales",
    "Claim on sales",
  ]);

  useEffect(() => {
    dispatch(getPartyNameAsync());
  }, []);

  const handleSelectChange = (selectedValues: any): void => {
    if (selectedValues !== undefined) {
      setAnotherField(true);
      setData([]);
      setCount(1);
    } else {
      setAnotherField(false);
      setData([]);
      setCount(1);
      form.resetFields();
    }
  };

  const handleInputEnter = (e: any): void => {
    e.preventDefault();
  };

  const columns = [
    {
      title: "S.No",
      dataIndex: "key",
      render: (_: any, _record: any, index: any) => index + 1,
    },
    {
      title: "Item",
      dataIndex: "item",
      width: 250,
      render: (_: any, record: any) => (
        <AutoComplete
          value={record.item}
          placeholder="Item Name"
          className="w-[100%]"
          allowClear
          onChange={(value: string) => {
            handleInputChange(record.key, "item", value || "");
          }}
          onSelect={(value: string) => {
            handleInputChange(record.key, "item", value);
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
          type="text"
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
          className="w-full h-10"
          value={record.unit}
          onChange={(value) => {
            handleInputChange(record.key, "unit", value);
          }}
        >
          <Option value="">NONE</Option>
          <Option value="meter">METER</Option>
          <Option value="weigth">WEIGHT</Option>
          <Option value="nos">NOS</Option>
        </Select>
      ),
    },
    {
      title: "Rate",
      dataIndex: "rate",
      render: (_: any, record: any) => (
        <Input
          type="text"
          value={record.rate}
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
            item: "",
            assAmt: 0,
            hsn: "",
            quantity: "0",
            unit: "",
            rate: "0",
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
        if (dataIndex === "item") {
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
          const CGST = +((taxAmt * (selectGst / 2)) / 100).toFixed(2);
          const SGST = +((taxAmt * (selectGst / 2)) / 100).toFixed(2);
          const IGST = +((taxAmt * selectGst) / 100).toFixed(2);
          const netAmt = +(taxAmt + IGST).toFixed(2);
          return {
            ...item,
            quantity: dataIndex === "quantity" ? value || 0 : item.quantity,
            taxAmt: dataIndex === "taxAmt" ? value || 0 : parseFloat(taxAmt.toFixed(2)),
            rate: dataIndex === "rate" ? value || 0 : item.rate,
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

  const calculateTotals = (): any => {
    if (data.length === 0)
      return { total: 0, cgst: 0, sgst: 0, igst: 0, netAmt: 0 };
  
    const arrayModified = data.map((item: any) => {
      const taxAmt = parseFloat(item.taxAmt) || 0;
      const CGST = +((taxAmt * (selectGst / 2)) / 100).toFixed(2);
      const SGST = +((taxAmt * (selectGst / 2)) / 100).toFixed(2);
      const IGST = +((taxAmt * selectGst) / 100).toFixed(2);
      const netAmt = +(taxAmt + IGST).toFixed(2);
      return {
        ...item,
        taxAmt,
        CGST,
        SGST,
        IGST,
        netAmt,
      };
    });
  
    const total = arrayModified.reduce(
      (acc: any, item: any) => acc + item.taxAmt,
      0,
    );
    const cgst = total * ((selectGst / 2) / 100);
    const sgst = total * ((selectGst / 2) / 100);
    const igst = total * ((selectGst) / 100);
    const netAmt = total + igst;
    return { total, cgst, sgst, igst, netAmt };
  };

  const { total, cgst, sgst, igst, netAmt } = calculateTotals();

  const onFinish = (values: any): any => {
    const dispatchMast = {
      ...values,
      taxAmt: total.toFixed(2),
      CGST: cgst.toFixed(2),
      SGST: sgst.toFixed(2),
      IGST: igst.toFixed(2),
      netAmt: Math.round(+netAmt).toFixed(2),
      creditNoteDataList: data,
    };
    setIsLoading(true);
    dispatch(createCreditNote(dispatchMast) as any);
  };

  useEffect(() => {
    if (creditNoteStatus === ApiStatus.success) {
      // eslint-disable-next-line @typescript-eslint/non-nullable-type-assertion-style
      const printWindow = window.open() as Window;
      if (printWindow !== null) {
        printWindow.document.write(`
        <html>
           <head>
             <title>Print</title>
           </head>
           <body>
             <embed src="data:application/pdf;base64,${creditNote}" type="application/pdf" style="width: 100%; height: 100vh;" />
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
    }
    dispatch(clearcreditNote() as any);
    setIsLoading(false);
  }, [creditNote, creditNoteStatus]);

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
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Type"
              required
              name="type"
              rules={[
                { required: true, message: "Please select a type" },
              ]}
            >
              <Select
                placeholder="Select an option"
                optionFilterProp="children"
              >
                <Option
                  key={1}
                  value={'CRN'}
                >
                  Credit Note
                </Option>
                <Option
                  key={1}
                  value={'DBN'}
                >
                  Debit Note
                </Option>
              </Select>
            </Form.Item>
          </Col>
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
              <Col xs={24} sm={8} md={8} lg={8}>
                <Form.Item
                  label="Original Invoice"
                  required
                  name="referenceNo"
                  rules={[
                    { required: true, message: "Please input a discount!" },
                  ]}
                >
                  <Input
                    placeholder="referenceNo"
                    onPressEnter={handleInputEnter}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={8} md={8} lg={8}>
                <Form.Item label="Remarks" name="remarks" rules={[
                  { max: 99, message: "The remark is a bit long. Could you please shorten it?" },
                ]}>
                  <Input
                    placeholder="Remarks"
                    onPressEnter={handleInputEnter}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={8} md={8} lg={8}>
                <Form.Item
                  label="GST"
                  required
                  name="gstRate"
                  rules={[
                    {
                      required: true,
                      message: "Please add GST!",
                    },
                  ]}
                >
                  <Input
                    type="number"
                    placeholder="gst"
                    onChange={(e) => {
                      setSelectGst(+e.target.value);
                    }}
                    onPressEnter={handleInputEnter}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={8} md={8} lg={8}>
                <Form.Item>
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
          <Table bordered
            size="small"
            dataSource={data}
            columns={columns}
            pagination={false}
            rowKey="key"

            summary={() => (
              <Table.Summary.Row>
                <Table.Summary.Cell index={0} colSpan={6}>
                  Total
                </Table.Summary.Cell>
                <Table.Summary.Cell index={1}>
                  {total.toFixed(2)}
                </Table.Summary.Cell>
                <Table.Summary.Cell index={2} colSpan={2}></Table.Summary.Cell>
              </Table.Summary.Row>
            )}
          />
        )}
        <div className="bg-primary p-3 rounded-lg mt-[20px]">
          <Row gutter={[16, 16]} justify="space-between">
            <Col xs={12} sm={8} md={6} lg={4}>
              <div className="text-white font-semibold">
                Total: <span>{total.toFixed(2)}</span>
              </div>
            </Col>
            <Col xs={12} sm={8} md={6} lg={4}>
              <div className="text-white font-semibold">
                CGST ({selectGst / 2}%): <span>{cgst.toFixed(2)}</span>
              </div>
            </Col>
            <Col xs={12} sm={8} md={6} lg={4}>
              <div className="text-white font-semibold">
                SGST ({selectGst / 2}%): <span>{sgst.toFixed(2)}</span>
              </div>
            </Col>
            <Col xs={12} sm={8} md={6} lg={4}>
              <div className="text-white font-semibold">
                IGST ({selectGst}%): <span>{igst.toFixed(2)}</span>
              </div>
            </Col>
            <Col xs={24} sm={12} md={6} lg={4}>
              <div className="text-white font-semibold">
                Net Amount: <span>{Math.round(+netAmt).toFixed(2)}</span>
              </div>
            </Col>
          </Row>
        </div>
        {showAnotherField && (
          <Space wrap className="btn-group mt-5">
            <Button type="primary" htmlType="submit" disabled={isLoading}>
              {isLoading ? "loading" : "Save"}
            </Button>
            <Button>Cancel</Button>
          </Space>
        )}
      </Form>
    </>
  );
};

export default CreditNote;
