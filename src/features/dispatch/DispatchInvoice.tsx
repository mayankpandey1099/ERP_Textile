import React, { useEffect } from "react";
import { Form, Input, Row, Col, Space, Button } from "antd";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { resetInvoiceState } from "./slice";
import { postInvoiceAsync } from "./DispatchAction";

const Invoice: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const {
    invoiceData,
    invoiceLoading,
  }: { invoiceData: string; invoiceLoading: any } = useAppSelector(
    (state: any) => state.dispatch,
  );

  const onFinish = (values: any): void => {
    dispatch(postInvoiceAsync(values.invoice));
  };

  useEffect(() => {
    if (invoiceData !== null) {
      setTimeout(() => {
        // eslint-disable-next-line @typescript-eslint/non-nullable-type-assertion-style
        const printWindow = window.open() as Window;
        if (printWindow !== window) {
          printWindow.document.write(`
            <html>
              <head>
                <title>Print</title>
              </head>
              <body>
                <embed src="data:application/pdf;base64,${invoiceData}" type="application/pdf" style="width: 100%; height: 100vh;" />
              </body>
            </html>
          `);
          printWindow.document.close();
        } else {
          console.error(
            "Failed to open a new window. Please allow pop-ups for this website.",
          );
        }
        form.resetFields();
        dispatch(resetInvoiceState());
      }, 100);
    }
  }, [invoiceData]);

  return (
    <div>
      <Form layout="vertical" form={form} onFinish={onFinish}>
        <Row>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Invoice No"
              required
              name="invoice"
              rules={[{ required: true, message: "Please input invoice No!" }]}
            >
              <Input
                placeholder="Invoice No"
              />
            </Form.Item>
          </Col>
        </Row>
        <Space wrap className="btn-group mt-3">
          <Button type="primary" htmlType="submit" disabled={invoiceLoading}>
            {invoiceLoading === true ? "Loading" : "Save"}
          </Button>
          <Button>Cancel</Button>
        </Space>
      </Form>
    </div>
  );
};

export default Invoice;
