import React, { useEffect } from "react";

import { Form, Input, Row, Col, Button, Space, Select } from "antd";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import {
  getUploadImageSuccess,
} from "./slice";

import { postEmployeeDataAsync, getDepartmentData, getDesignationByIdAsync, getSubdepartmentByIdAsync, postUploadImageBack, postUploadImageFront, postUploadImageEmployeeAsync } from "./EmployeeAction";

const { Option } = Select;

const AADHAAR_NUMBER_REGEX = /^[2-9]{1}[0-9]{11}$/;

const Employee: React.FC = () => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const {
    postEmployeeData,
    postEmployeeDataLoading,
    departmentValue,
    designationValue,
    subdepartmentValue,
    imageEmployee,
    imageAdhaarFront,
    imageAdhaarBack,
  } = useAppSelector((state: any) => state.employee);

  const validateAadhaarNumber = async (
    _: any,
    value: string
  ): Promise<void> => {
    if (value === null || value === undefined) {
      await Promise.reject(new Error("Please input a aadhaar number!"));
    }

    if (!AADHAAR_NUMBER_REGEX.test(value)) {
      await Promise.reject(new Error("Invalid Aadhaar number format!"));
    }
    await Promise.resolve();
  };

  useEffect(() => {
    dispatch(getDepartmentData());
  }, []);

  useEffect(() => {
    if (postEmployeeData !== null && postEmployeeData !== false) {
      form.resetFields();
      dispatch(getUploadImageSuccess())
    }
  }, [postEmployeeData]);

  const handleSelectDepartment = (selectedValues: any): void => {
    dispatch(getDesignationByIdAsync(selectedValues));
    dispatch(getSubdepartmentByIdAsync(selectedValues));
  };

  const handleFileChange = (e: any, type: any): void => {
    const file = e.target.files[0];
    const formData = new FormData();
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    formData.append("file", file);
    if (type === "emp") {
      dispatch(postUploadImageEmployeeAsync(formData));
    } else if (type === "front") dispatch(postUploadImageFront(formData));
    else if (type === "back") {
      dispatch(postUploadImageBack(formData));
    }
  };

  const onFinish = (values: any): void => {
      const data ={...values,
      employeePhoto: imageEmployee,
      adhaarFront: imageAdhaarFront,
      adhaarBack: imageAdhaarBack,
    };
    dispatch(postEmployeeDataAsync(data))
  };

  return (
    <div>
      <Form
        layout="vertical"
        form={form}
        onFinish={onFinish}
        initialValues={{
          firstName: null,
          middleName: null,
          lastName: null,
          empId: null,
          adhaar: null,
          MobileNo1: null,
          departmentId: null,
          designationId: null,
          subDepartmentId: null,
        }}
      >
        <Row
          gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }} align='bottom'>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="First Name"
              required
              name="firstName"
              rules={[
                { required: true, message: "Please input a first name!" },
              ]}
            >
              <Input
                placeholder="First Name"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Middle Name"
              name="middleName"
            >
              <Input
                placeholder="Middle Name"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Last Name"
              name="lastName"
            >
              <Input
                placeholder="Last Name"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Employee Id"
              required
              name="empId"
              rules={[
                { required: true, message: "Please input a employee id!" },
              ]}
            >
              <Input
                placeholder="Employee Id"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Aadhaar Number"
              required
              name="adhaar"
              rules={[{ validator: validateAadhaarNumber }]}
            >
              <Input
                placeholder="Aadhaar"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Contact Number" name="MobileNo1">
              <Input
                placeholder="Contact Number"
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Employee Photo"
              required
              name="employeePhoto"
              rules={[
                { required: true, message: "Please input a employee photo!" },
              ]}
            >
              <Input
                type="file"
                onChange={(e) => {
                  handleFileChange(e, "emp");
                }}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Aadhaar Front" name="adhaarFront">
              <Input
                type="file"
                onChange={(e) => {
                  handleFileChange(e, "front");
                }}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Aadhaar Back" name="adhaarBack">
              <Input
                type="file"
                onChange={(e) => {
                  handleFileChange(e, "back");
                }}
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Department Name"
              required
              name="departmentId"
              rules={[
                { required: true, message: "Please select a department name" },
              ]}
            >
              <Select
                showSearch
                placeholder="Select an option"
                optionFilterProp="children"
                filterOption={(input: any, option: any) =>
                  option.children.toLowerCase().indexOf(input.toLowerCase()) >=
                  0
                }
                onChange={handleSelectDepartment}
              >
                {departmentValue.map((option: any) => (
                  <Option key={option.id} value={option.id}>
                    {option.name}
                  </Option>
                ))}{" "}
                *
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item label="Designation Name" required name="designationId">
              <Select
                showSearch
                placeholder="Select an option"
                optionFilterProp="children"
                filterOption={(input: any, option: any) =>
                  option.children.toLowerCase().indexOf(input.toLowerCase()) >=
                  0
                }
              >
                {designationValue.map((option: any) => (
                  <Option key={option.id} value={option.id}>
                    {option.name}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Sub Department Name"
              name="subDepartmentId"
            >
              <Select
                showSearch
                placeholder="Select an option"
                optionFilterProp="children"
                filterOption={(input: any, option: any) =>
                  option.children.toLowerCase().indexOf(input.toLowerCase()) >=
                  0
                }
              >
                {subdepartmentValue.map((option: any) => (
                  <Option key={option.id} value={option.id}>
                    {option.name}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
        </Row>

       
        <Space wrap className="btn-group">
          <Button type="primary" htmlType="submit" disabled={postEmployeeDataLoading}>
            Save
          </Button>
          <Button>Cancel</Button>
        </Space>
      </Form>
    </div>
  );
};

export default Employee;