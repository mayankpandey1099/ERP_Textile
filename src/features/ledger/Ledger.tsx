import { Row, Col, Input, Space, Button, Form, Select } from "antd";
import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { type RootState } from "../../redux/store";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";
import { fetchGroupNamesList } from "../groups/slice";
import { clearLedgerStatus, createLedger } from "./slice";
import { ApiStatus } from "../jetSequence/slice";

const { Option } = Select;

const Ledger: React.FC = () => {
    const [form] = Form.useForm();
    const dispatch = useAppDispatch();
    const [isLoading, setIsLoading] = useState(false);

    const { groupList, groupListMessage, groupListStatus } = useAppSelector(
        (state: RootState) => state.group,
    );

    const { ledgerMessage, ledgerStatus } = useAppSelector(
        (state: RootState) => state.ledger,
    );

    useEffect(() => {
        dispatch(fetchGroupNamesList() as any);
    }, [dispatch]);

    useEffect(() => {
        if (groupListStatus === ApiStatus.error) {
            showErrorMessage(groupListMessage);
        }
    }, [groupListStatus, groupListMessage]);

    useEffect(() => {
        if (ledgerStatus === ApiStatus.success) {
            showSuccessMessage(ledgerMessage);
            form.resetFields();
        }
        if (ledgerStatus === ApiStatus.error) {
            showErrorMessage(ledgerMessage);
        }
        setIsLoading(false);
        dispatch(clearLedgerStatus() as any);
    }, [ledgerStatus, ledgerMessage]);

    const onFinish = (values: any): void => {
        const data = {
            ...values,
        };
        try {
            dispatch(createLedger(data) as any);
        } catch (error) {
            console.error("API call failed:", error);
        }
        setIsLoading(true);
    };

    return (
        <div>
            <Form layout="vertical" form={form} onFinish={onFinish}>
                <Row
                    gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
                    <Col xs={24} sm={8} md={8} lg={8}>
                        <Form.Item
                            label="Parent Group"
                            required
                            name="parentGroupId"
                        >
                            <Select
                                showSearch
                                placeholder="Select an Quality"
                                optionFilterProp="children"
                                filterOption={(input: string, option: any) => {
                                    const children =
                                        option.children !== ""
                                            ? option.children
                                                  .toString()
                                                  .toLowerCase()
                                            : "";
                                    const title =
                                        option.title !== ""
                                            ? option.title
                                                  .toString()
                                                  .toLowerCase()
                                            : "";
                                    return (
                                        (typeof children === "string" &&
                                            children.includes(
                                                input.toLowerCase(),
                                            )) ||
                                        (typeof title === "string" &&
                                            title.includes(input.toLowerCase()))
                                    );
                                }}
                            >
                                {groupList.map((option: any) => (
                                    <Option
                                        key={option.groupId}
                                        value={option.groupId}
                                        title={option.groupName}
                                    >
                                        <div
                                            className="flex justify-between"
                                        >
                                            <span className="text-left">
                                                {option.groupName}
                                            </span>
                                            <span
                                                className="text-right"
                                            >
                                                {option.groupCode}
                                            </span>
                                        </div>
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={8}>
                        <Form.Item
                            label="Ledger Name"
                            required
                            name="ledgerName"
                            rules={[
                                {
                                    required: true,
                                    message: "Please input your Name!",
                                },
                            ]}
                        >
                            <Input  placeholder="Ledger Name" />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={8}>
                        <Form.Item
                            label="Ledger Code"
                            required
                            name="ledgerCode"
                            rules={[
                                {
                                    required: true,
                                    message: "Please input your Ldeger Code!",
                                },
                            ]}
                        >
                            <Input  placeholder="Ledger Code" />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={8}>
                        <Form.Item
                            label="Type"
                            required
                            name="type"
                            rules={[
                                {
                                    required: true,
                                    message: "Please input your type!",
                                },
                            ]}
                        >
                            <Input  placeholder="Type" />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={8}>
                        <Form.Item
                            label="Description"
                            name="description"
                        >
                            <Input  placeholder="Description" />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={4} md={4} lg={4}>
                        <Form.Item
                            label="O/P Balance "
                            required
                            name="openingBalance"
                            rules={[
                                {
                                    required: true,
                                    message:
                                        "Please input your Opening Balance!",
                                },
                            ]}>
                            <Input placeholder="Opening Balance" />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={2} md={2} lg={4}>
                        <Form.Item
                            label="Cr/Db"
                            required
                            name="openingBalanceIndicater"
                            rules={[
                                {
                                    required: true,
                                    message: "Please select indicater!",
                                },
                            ]} >
                            <Select
                                placeholder="Select Tags" className="w-full"
                                options={[
                                    {
                                        label: "Credit",
                                        value: "credit",
                                    },
                                    {
                                        label: "debit",
                                        value: "Debit",
                                    },
                                ]}
                            />
                        </Form.Item>
                    </Col>
                </Row>

                <Space wrap className="btn-group" >
                    <Button
                        type="primary"
                        htmlType="submit"
                        loading={isLoading}
                    >
                        Save
                    </Button>
                </Space>
            </Form>
        </div>
    );
};

export default Ledger;
