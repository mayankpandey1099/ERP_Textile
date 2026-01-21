import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { Form, Input, Row, Col, Modal } from "antd";
import { generateOTPAsync, generateTrueOTPAsync } from "./DispatchAction";
import { resetOtpAction } from "./slice";

const DeleteModal: React.FC<any> = ({ isModalVisible, setIsModalVisible, invoiceNumber }) => {
    const [form] = Form.useForm();
    const dispatch = useAppDispatch();
    const { generateOTP, generateTrueOTP, loadingOtp, loadingTrueOtp } = useAppSelector((state: any) => state.dispatch);
    const [isOtpStep, setIsOtpStep] = useState(false);

    const isLoading = isOtpStep ? !!loadingTrueOtp : !!loadingOtp;

    const onFinish = (values: any): void => {
        if (!isOtpStep) {
            dispatch(generateOTPAsync(values));
        } else {
            dispatch(generateTrueOTPAsync({ ...values, invoiceNo: invoiceNumber }));
        }
    };

    useEffect(() => {
        if (generateOTP) {
            setIsOtpStep(true);
        }
    }, [generateOTP]);

    useEffect(() => {
        if (generateTrueOTP) {
            setIsModalVisible(false);
            dispatch(resetOtpAction());
            setIsOtpStep(false);
        }
    }, [generateTrueOTP]);

    useEffect(() => {
        form.setFieldsValue({ invoiceNo: invoiceNumber });
    }, [invoiceNumber]);

    return (
        <Modal
            title={isOtpStep ? "Enter OTP" : "Dispatch"}
            visible={isModalVisible}
            onCancel={() => setIsModalVisible(false)}
            onOk={() => form.submit()}
            confirmLoading={isLoading}
        >
            <Form layout="vertical" form={form} onFinish={onFinish}>
                {!isOtpStep ? (
                    <Row gutter={[12, 12]}>
                        <Col span={24}>
                            <Form.Item
                                label="Reason"
                                name="message"
                                rules={[{ required: true, message: "Please input message!" }]}
                            >
                                <Input size="large" placeholder="Reason" maxLength={100} disabled={isLoading} />
                            </Form.Item>
                        </Col>
                        <Col span={24}>
                            <Form.Item label="Invoice No" name="invoiceNo">
                                <Input size="large" value={invoiceNumber} disabled />
                            </Form.Item>
                        </Col>
                    </Row>
                ) : (
                    <Row gutter={[12, 12]}>
                        <Col span={24}>
                            <Form.Item
                                label="OTP"
                                name="otp"
                                rules={[{ required: true, message: "Please input OTP!" }]}
                            >
                                <Input type="number" size="large" placeholder="OTP" disabled={isLoading} />
                            </Form.Item>
                        </Col>
                    </Row>
                )}
            </Form>
        </Modal>
    );
};

export default DeleteModal;
