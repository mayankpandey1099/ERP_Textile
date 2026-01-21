import React, { useEffect } from 'react';
import { Form, Select, Input, DatePicker, Button, Card, Row, Col } from 'antd';
import { Typography } from 'antd';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { RootState } from '../../redux/store';
import { showErrorMessage, showSuccessMessage } from '../../utils/toastUtils';
import { postInvoiceAdvancePayments } from './slice';
import { ApiStatus } from '../jetSequence/slice';
import { getPartyNameAsync } from "../quality/QualityAction";

const { Title } = Typography;
const { Option } = Select;

const AdvanceReceived: React.FC = () => {
    const [form] = Form.useForm();
    const dispatch = useAppDispatch();
    const { advanceBill } = useAppSelector((state: RootState) => state.salesPayment);
    const { partyNameData } = useAppSelector((state: any) => state.quality);

    const onFinish = (values: any) => {
        const data = {...values, amt: parseFloat(values.amt)}
        dispatch(postInvoiceAdvancePayments([data]));
    };

    useEffect(() => {
        if (advanceBill.status === ApiStatus.loading) {
            return;
        }
        if (advanceBill.status === ApiStatus.success) {
            form.resetFields();
            showSuccessMessage(advanceBill.msg);
        }
        if (advanceBill.status === ApiStatus.error) {
            showErrorMessage(advanceBill.msg);
        }
    },[advanceBill])

    useEffect(() => {
        dispatch(getPartyNameAsync());
    },[]);

    return (
        <Card className='p-3 m-3'>
            <Title>Advance Payment</Title>
            <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                initialValues={{ bank: 'HDFC' }}
            >
                <Row
                    gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }} align="stretch"
                >
                    <Col xs={24} sm={8} md={6} lg={8}>
                        <Form.Item
                            label="Party"
                            required
                            name="partyId"
                            rules={[
                                {
                                    required: true,
                                    message: "Please Select a party!",
                                },
                            ]}
                        >
                            <Select
                                showSearch
                                allowClear
                                className="w-full"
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

                                    const searchInput = input.toLowerCase();

                                    return (
                                        partyName.includes(searchInput) ||
                                        partyCode.includes(searchInput)
                                    );
                                }}
                            >
                                {partyNameData.map((option: any) => (
                                    <Option
                                        key={option.id}
                                        value={option.id}
                                        title={option.partyCode}
                                        partyName={option.partyName}
                                    >
                                        <div className="flex justify-between">
                                            <span className="text-left">
                                                {option.partyName}
                                            </span>
                                            <span className="text-right">
                                                {option.partyCode}
                                            </span>
                                        </div>
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>

                    <Col xs={24} sm={8} md={8} lg={8}>
                        <Form.Item name="bank" label="Bank">
                            <Input value="HDFC" readOnly />
                        </Form.Item>
                    </Col>

                    <Col xs={24} sm={8} md={8} lg={8}>
                        <Form.Item
                            name="type"
                            label="Payment Type"
                            rules={[{ required: true, message: 'Please select payment type' }]}
                        >
                            <Select
                                placeholder="Select payment type"
                            >
                                {<Option value="cash">Cash</Option>}
                                {<Option value="cheque">Cheque</Option>}
                                {<Option value="neft">NEFT</Option>}
                                {<Option value="rtgs">RTGS</Option>}
                                {<Option value="fundtransfer">Fund Transfer</Option>}
                                {<Option value="imps">IMPS</Option>}
                            </Select>
                        </Form.Item>
                    </Col>

                    <Col xs={24} sm={8} md={8} lg={8}>
                        <Form.Item
                            name="typeNo"
                            label="Transaction ID/Number"
                            rules={[{ required: true, message: 'Please enter type ID' }]}
                        >
                            <Input placeholder="Enter type ID or number" />
                        </Form.Item>
                    </Col>

                    <Col xs={24} sm={8} md={8} lg={5}>
                        <Form.Item
                            name="amt"
                            label="Amount"
                            rules={[
                                { required: true, message: 'Please enter amount' },
                            ]}
                        >
                            <Input
                                type="number"
                                placeholder="Enter amount"
                                prefix="₹"
                                onWheel={(e) => (e.target as HTMLElement).blur()}
                            />
                        </Form.Item>
                    </Col>
                    
                    <Col xs={24} sm={8} md={8} lg={8}>
                        <Form.Item
                            name="receivingDate"
                            label="Receiving Date"
                            rules={[{ required: true, message: 'Please select date' }]}
                        >
                            <DatePicker className='w-full' format="DD-MM-YYYY" />
                        </Form.Item>
                    </Col>

                    <Col xs={24} sm={8} md={8} lg={3}>
                        <Form.Item >
                            <div className='flex items-end justify-end h-full mt-6'>
                            <Button type="primary" htmlType="submit" loading={advanceBill.status === ApiStatus.loading}>
                                Submit
                            </Button>
                            </div>
                        </Form.Item>
                    </Col>

                </Row>
            </Form>
        </Card>
    );
};

export default AdvanceReceived;