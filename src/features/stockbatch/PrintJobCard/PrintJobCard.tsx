import React, { useEffect, useRef, useState } from "react";
import {
  Form,
  Input,
  Row,
  Col,
  Button,
} from "antd";
import { useReactToPrint } from "react-to-print";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { getStockDivideValueAction } from "../slice";
import FunctionalComponentToPrint from "../StockInward/ComponentToPrint";
import { printJobCardByLotNo} from "../stockBatchAction";

const PrintJobCard: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const [headercolor, setheadercolor] = useState<string[]>([]);
  const componentRef = useRef<HTMLDivElement>(null);

  const { dataPrint, lotPrintLoading }: 
  { dataPrint: any, lotPrintLoading: any } = useAppSelector((state: any) => state.stock)

  const onFinish = (values: any): void => {
    dispatch(printJobCardByLotNo(values.lotNo))
  };

  useEffect(() => {
    if (
      dataPrint !== undefined &&
      dataPrint !== null &&
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      Object.keys(dataPrint).length !== 0
    ) {
      if (dataPrint.masterName === "GDM-D") {
        setheadercolor(["rgb(255,252,243)", "rgb(255, 242, 204)"]);
      } else if (dataPrint.masterName === "KETUL") {
        setheadercolor(["rgb(243,252,255)", "rgb(224, 247, 255)"]);
      } else if (dataPrint.masterName === "GDM-R") {
        setheadercolor(["rgb(255,243,249)", "rgb(255, 224, 240)"]);
      } else {
        setheadercolor(["rgb(245,255,243)", "rgb(230, 255, 224)"]);
      }
      handlePrint();
      form.resetFields()
      dispatch(getStockDivideValueAction())
    }
  }, [dataPrint]);
  
  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    pageStyle: `
    @page {
      size: A5;
      margin: 10mm;
    }
    @media print {
      body {
        -webkit-print-color-adjust: exact;
        color-adjust: exact;
      }
      .print-container {
        width: 100%;
        height: 100%;
      }
    }`,
  });

  return (
    <div>
      <div className="hidden">
        <FunctionalComponentToPrint
          ref={componentRef}
          headercolor={headercolor}
        />
      </div>

      <div  className=''>
      <Form layout="vertical" form={form} onFinish={onFinish}>
      <Row gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }} align='bottom'>
          <Col span={8}>
            <Form.Item
              label="Lot Number"
              required
              name="lotNo"
              rules={[{ required: true, message: "Please input a lot no!" }]}
            >
              <Input
                type="number"
                placeholder="Lot Number"
              />
            </Form.Item>
          </Col>
          <Col span={3}>
          <Form.Item>
          <Button type="primary" htmlType="submit" disabled={lotPrintLoading}>
              {lotPrintLoading === true ? "Loading" : "Search"}
            </Button>
          </Form.Item>
          </Col>
        </Row>
      </Form>
      </div>
    </div>
  );
};

export default PrintJobCard;
