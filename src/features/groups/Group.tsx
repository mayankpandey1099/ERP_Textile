import { Row, Col, Input, Space, Button, Form, Select } from "antd";
import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { showErrorMessage, showSuccessMessage } from "../../utils/toastUtils";
import { clearGroupStatus, createGroup, fetchGroupNamesList } from "./slice";
import { type RootState } from "../../redux/store";
import { ApiStatus } from "../jetSequence/slice";

const { Option } = Select;

const Group: React.FC = () => {
    const [form] = Form.useForm();
    const dispatch = useAppDispatch();
    const [isLoading, setIsLoading] = useState(false);

    const {
        groupList,
        groupListMessage,
        groupListStatus,
        groupMessage,
        groupStatus,
    } = useAppSelector((state: RootState) => state.group);

    useEffect(() => {
        dispatch(fetchGroupNamesList() as any);
    }, [dispatch]);

    useEffect(() => {
        if (groupListStatus === ApiStatus.error) {
            showErrorMessage(groupListMessage);
        }
    }, [groupListStatus, groupListMessage]);

    useEffect(() => {
        if (groupStatus === ApiStatus.loading) return;
        if (groupStatus === ApiStatus.success) {
            showSuccessMessage(groupMessage);
            setIsLoading(false);
            form.resetFields();
            dispatch(fetchGroupNamesList() as any);
        }
        if (groupStatus === ApiStatus.error) {
            showErrorMessage(groupMessage);
            setIsLoading(false);
        }
        dispatch(clearGroupStatus());
    }, [groupStatus, groupMessage]);

    const onFinish = (values: any): void => {
        const data = {
            ...values,
        };
        try {
            dispatch(createGroup(data) as any);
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
                                placeholder="Select an quality"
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
                                        <div className="flex justify-between"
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
                            label="Group Name"
                            required
                            name="groupName"
                            rules={[
                                {
                                    required: true,
                                    message: "Please input your Group name!",
                                },
                            ]}
                        >
                            <Input
                                placeholder="Group Name"
                            />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={8} md={8} lg={8}>
                        <Form.Item
                            label="Group Code"
                            required
                            name="groupCode"
                            rules={[
                                {
                                    required: true,
                                    message: "Please input your Group Code!",
                                },
                            ]}
                        >
                            <Input
                                placeholder="Group Code"
                            />
                        </Form.Item>
                    </Col>
                </Row>

                <Space wrap className="btn-group">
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

export default Group;
