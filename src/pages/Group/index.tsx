import React from "react";
// import { Tabs } from "antd";
import Group from "../../features/groups/Group";

const GroupPage: React.FC = () => {
    // const items = [
    //     {
    //         key: "1",
    //         label: "Add",
    //         children: <Group />,
    //     },
    // ];

    return (
        <div className="p-3 m-3 bg-white rounded-lg">
            {/* <Tabs defaultActiveKey="1" items={items} /> */}
            <Group />
        </div>
    );
};

export default GroupPage;
