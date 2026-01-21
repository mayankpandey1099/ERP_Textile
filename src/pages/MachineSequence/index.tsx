import React from "react";
import { Tabs } from "antd";
// import JetSequence from "../../features/jetSequence/JetSequence";
import JetSequenceStatic from "../../features/jetSequence/JetProgram/jetSequenceStatic";

const MachineSequencePage: React.FC = () => {
  const onChange = (key: any): void => {
    console.log(key);
  };

  const items = [
    {
      key: "1",
      label: "Add",
      children: <JetSequenceStatic />,
    },
  ];

  return (
    <div className="container">
      <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
    </div>
  );
};

export default MachineSequencePage;
