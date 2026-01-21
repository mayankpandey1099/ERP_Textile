import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { Form, Input, Row, Col, Modal, Select } from "antd";
import { fetchJetsStart } from "./slice";
import { type JetTasks } from "./JetSequence";

interface LabNoModalProps {
  setIsModalVisible: (visible: boolean) => void;
  jetSequence: JetTasks[];
}

const LabNoModal: React.FC<LabNoModalProps> = ({
  setIsModalVisible,
  jetSequence,
}) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const { labNoError } = useAppSelector((state: any) => state.jets);

  const [jetNo, setJetNo] = useState<string[]>([]);
  const [jetValues, setJetValues] = useState<string[][]>([]);
  const [selectedJet, setSelectedJet] = useState<string | undefined>(undefined);
  const [selectedPids, setSelectedPids] = useState<string[]>([]);

  useEffect(() => {
    if (labNoError !== "") {
      setIsModalVisible(false);
      dispatch(fetchJetsStart());
    }
  }, [labNoError, setIsModalVisible, dispatch]);

  useEffect(() => {
    const jetKeys: string[] = [];
    const jetValuesArray: string[][] = [];

    jetSequence.forEach((jet) => {
      const jetKey = Object.keys(jet)[0];
      jetKeys.push(jetKey);
      const pids = jet[jetKey].map((task) => task.pid ?? `R-${task.id}`);
      jetValuesArray.push(pids);
    });

    setJetNo(jetKeys);
    setJetValues(jetValuesArray);
  }, [jetSequence]);

  const handleJetChange = (value: string): void => {
    setSelectedJet(value);
    const index = jetNo.indexOf(value);
    setSelectedPids(jetValues[index]);
  };

  return (
    <Modal
      title="LabNo"
      visible={true}
      onCancel={() => {
        setIsModalVisible(false);
      }}
      onOk={() => {
        form
          .validateFields()
          .then(() => {
            form.submit();
          })
          .catch((errorInfo) => {
            console.log("Validation failed:", errorInfo);
          });
      }}
    >
      <Form layout="vertical" form={form}>
        <Row
          gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}
          className="p-4 m-5"
        >
          <Col xs={24} sm={24} md={12} lg={12}>
            <Form.Item
              label="Jet Number"
              name="jetNumber"
              rules={[{ required: true, message: "Please select a Jet!" }]}
            >
              <Select placeholder="Select a Jet" onChange={handleJetChange}>
                {jetNo.map((option) => (
                  <Select.Option key={option} value={option}>
                    {option}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} sm={24} md={12} lg={12}>
            <Form.Item
              label="PID"
              name="pid"
              rules={[{ required: true, message: "Please select a PID!" }]}
            >
              <Select
                placeholder="Select a PID"
                disabled={selectedJet === undefined}
              >
                {selectedPids.map((pid) => (
                  <Select.Option key={pid} value={pid}>
                    {pid}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} sm={24} md={24} lg={24}>
            <Form.Item
              label="Lab No"
              name="labNo"
              rules={[{ required: true, message: "Please input Lab No!" }]}
            >
              <Input size="large" placeholder="Lab No" />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default LabNoModal;
