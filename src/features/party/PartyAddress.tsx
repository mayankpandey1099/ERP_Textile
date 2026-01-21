/* eslint-disable @typescript-eslint/no-unsafe-argument */
import React, { useState } from "react";
import { Form, Input, Button, Checkbox, Space, Col, Row, Select } from "antd";

// src/constants/indian-states.ts
export const indianStates: any = {
    "JAMMU AND KASHMIR": 1,
    "HIMACHAL PRADESH": 2,
    "PUNJAB": 3,
    "CHANDIGARH": 4,
    "UTTARAKHAND": 5,
    "HARYANA": 6,
    "DELHI": 7,
    "RAJASTHAN": 8,
    "UTTAR PRADESH": 9,
    "BIHAR": 10,
    "SIKKIM": 11,
    "ARUNACHAL PRADESH": 12,
    "NAGALAND": 13,
    "MANIPUR": 14,
    "MIZORAM": 15,
    "TRIPURA": 16,
    "MEGHALAYA": 17,
    "ASSAM": 18,
    "WEST BENGAL": 19,
    "JHARKHAND": 20,
    "ORISSA": 21,
    "CHHATTISGARH": 22,
    "MADHYA PRADESH": 23,
    "GUJARAT": 24,
    "DAMAN AND DIU": 25,
    "DADAR AND NAGAR HAVELI": 26,
    "MAHARASTRA": 27,
    "KARNATAKA": 29,
    "GOA": 30,
    "LAKSHADWEEP": 31,
    "KERALA": 32,
    "TAMIL NADU": 33,
    "PUDUCHERRY": 34,
    "ANDAMAN AND NICOBAR": 35,
    "TELANGANA": 36,
    "ANDHRA PRADESH": 37,
    "OTHER TERRITORY": 97,
    "OTHER COUNTRY": 96,
};

const { Option } = Select;

interface AddressFormProps {
    index: number;
    isDefault: boolean;
    addressesLength: number;
    onRemove: () => void;
    onDefaultChange: (index: number) => void;
    addAddress: (e: any) => any;
}

const PartyAddressForm: React.FC<AddressFormProps> = ({
    index,
    isDefault,
    addressesLength,
    onRemove,
    onDefaultChange,
    addAddress,
}) => {
    const [selectedState, setSelectedState] = useState<string | null>(null); // To track selected state

    // Handle state selection
    const handleStateChange = (value: string): any => {
        setSelectedState(value);
    };

    return (
        <div>
            <>
                <div className="text-base font-semibold mb-2">
                    {index + 1 === 1 ? "Company Address" : `Shipping Address ${index}`}
                </div>
                <Row
                    gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }} align='bottom'>
                    {index !== 0 && <Col xs={24} sm={12}>
                        <Form.Item
                            label="Ship to"
                            name={['addresses', index, 'shipTo']}
                            rules={[
                                { max: 90, message: "Ship to address cannot exceed 90 characters" },
                                { min: 4, message: "Ship to address must be at least 4 characters" },
                                {
                                    whitespace: true,
                                    message: "Cannot be only whitespace"
                                }
                            ]}
                        >
                            <Input
                                
                                placeholder="Ship to"
                                maxLength={50}
                            />
                        </Form.Item>
                    </Col>}
                    <Col xs={24} sm={12}>
                        <Form.Item
                            label="Address Line 1"
                            required
                            name={['addresses', index, 'addressLine1']}
                            rules={[
                                {
                                    required: true,
                                    message: "Please input an address line 1!",
                                },
                                { max: 50, message: "Address Line 1 cannot exceed 50 characters" },
                            ]}
                        >
                            <Input
                                
                                placeholder="Address Line 1"
                                maxLength={50}
                            />
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={12}>
                        <Form.Item
                            label="Address Line 2"
                            required
                            name={['addresses', index, 'addressLine2']}
                            rules={[
                                {
                                    required: true,
                                    message: "Please input an address line 2!",
                                },
                                { max: 50, message: "Address Line 2 cannot exceed 50 characters" },
                            ]}
                        >
                            <Input
                                
                                placeholder="Address Line 2"
                                maxLength={50}
                            />
                        </Form.Item>
                    </Col>

                    <Col xs={24} sm={4}>
                        <Form.Item
                            label="Pincode"
                            required
                            name={['addresses', index, 'pinCode']}
                            rules={[
                                {
                                    required: true,
                                    message: "Please input a valid 6-digit pincode!",
                                    len: 6,
                                },
                            ]}
                        >
                            <Input
                                
                                maxLength={6}
                                placeholder="Pincode"
                            />
                        </Form.Item>
                    </Col>

                    {/* State Select Dropdown */}
                    <Col xs={24} sm={6}>
                        <Form.Item
                            label="State"
                            required
                            name={['addresses', index, 'state']}
                            rules={[
                                {
                                    required: true,
                                    message: "Please select a state!",
                                },
                            ]}
                        >
                            <Select
                                
                                allowClear
                                showSearch
                                placeholder="Select State"
                                onChange={handleStateChange}
                                value={selectedState}
                            >
                                {Object.keys(indianStates).map((state) => (
                                    <Option key={state} value={state}>
                                        {state}
                                    </Option>
                                ))}
                            </Select>
                        </Form.Item>
                    </Col>

                    <Col xs={24} sm={6}>
                        <Form.Item
                            label="City"
                            required
                            name={['addresses', index, 'city']}
                            rules={[
                                {
                                    required: true,
                                    message: "Please input a city!",
                                },
                            ]}
                        >
                            <Input
                                
                                placeholder="City"
                            />
                        </Form.Item>
                    </Col>

                    <Col xs={24} sm={6}>
                        <Form.Item name="isDefault" className="flex-row">
                            <div>
                                <Checkbox
                                    checked={isDefault}
                                    disabled={addressesLength === 1}
                                    onChange={() => { onDefaultChange(index); }} />
                                <label className="ml-2">Is Shipping Address</label>
                            </div>

                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={6}>
                        <Form.Item name="isDefault">
                            <Button type="dashed" onClick={addAddress} block className="flex items-center justify-center">
                                Add New Address
                            </Button>
                        </Form.Item>
                    </Col>
                    <Col xs={24} sm={3}>
                        <Space>
                            {addressesLength > 1 && (
                                <Form.Item name="isDefault">
                                    <Button type="dashed" danger onClick={onRemove} className="flex items-center justify-center">
                                        Remove Address
                                    </Button>
                                </Form.Item>
                            )}
                        </Space>
                    </Col>
                </Row>
            </>
        </div>
    );
};

export default PartyAddressForm;
