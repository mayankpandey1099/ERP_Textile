/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import React, { useEffect } from "react";
import { Form, Input, Modal, Select } from "antd";
import { type Task, fetchLabNoStart, createShadeData } from "../slice";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { type RootState } from "../../../redux/store";

const { Option } = Select;

interface ColorShadeModalProps {
  isShadeModalVisible: boolean;
  setIsShadeModalVisible: (visible: boolean) => void;
  setIsModalVisible: (visible: boolean) => void;
  task: Task;
}

const ColorShadeModal: React.FC<ColorShadeModalProps> = ({
  isShadeModalVisible,
  setIsShadeModalVisible,
  setIsModalVisible,
  task,
}) => {
  const dispatch = useAppDispatch();
  const [form] = Form.useForm();

  const {
    labNos,
  }: { labNos: any; } =
    useAppSelector((state: RootState) => state.jets);
  useEffect(() => {
    dispatch(fetchLabNoStart());
  }, [dispatch]);

  const onFinish = (values: any): void => {
    let pid = task.pid;
    if (task.status === "request") {
      pid = `R-${task.id}`;
    }
    const data = {
      ...values,
      pid,
      id: task.id,
    };
    dispatch(createShadeData(data) as any);
    setIsShadeModalVisible(false);
  };

  const onCancel = (): void => {
    setIsShadeModalVisible(false);
    setIsModalVisible(false)
  };

  const filterOption = (
    input: string,
    option?: { label: string; value: string },
  ): boolean =>
    (option?.label ?? "").toLowerCase().includes(input.toLowerCase());

  return (
    <Modal
      className="mt-7.5"
      title="LabNo"
      open={isShadeModalVisible}
      onOk={form.submit}
      onCancel={onCancel}
    >
      <div
        className="bg-white font-bold text-black text-base mt--10px rounded-md text-center w-full h-10 overflow-hidden"
      >
        <Form
          form={form}
          layout="vertical"
          initialValues={{
            labNo: task.labNo,
            shadeNo: "",
          }}
          onFinish={onFinish}
        >
          <Form.Item label="PartyName">
            <Input
              value={task.partyName}
              disabled
              className="bg-white font-bold text-black text-base mt--10px rounded-md text-center w-full h-10 overflow-hidden"
            />
          </Form.Item>
          <Form.Item label="Quality Code">
            <Input
              value={task.qualityCode}
              disabled
              className="bg-white font-bold text-black text-base mt-[-10px] rounded-md text-center w-full h-10 overflow-hidden"
            />
          </Form.Item>
          <Form.Item
            label="LabNo"
            name="labNo"
            rules={[{ required: true, message: "Please select a lab number!" }]}
          >
            <Select
              showSearch
              placeholder="Select an option"
              optionFilterProp="children"
              filterOption={filterOption}
              className="w-full"
            >
              {labNos.map((option: any) => (
                <Option key={option.labNo} value={option.labNo}>
                  {option.labNo}
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            label="ShadeNo"
            name="shadeNo"
            rules={[
              { required: true, message: "Please input the shade number!" },
            ]}
          >
            <Input />
          </Form.Item>
        </Form>
      </div>
    </Modal>
  );
};

export default ColorShadeModal;
