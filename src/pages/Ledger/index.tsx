import React from "react";
import Ledger from "../../features/ledger/Ledger";

const LedgerPage: React.FC = () => {
    // const items = [
    //     {
    //         key: "1",
    //         label: "Add",
    //         children:,
    //     },
    // ];

    return (
        <div className="m-3 p-3 bg-white rounded-lg">
            {/* <Tabs defaultActiveKey="1" items={items} /> */}
            <Ledger />
        </div>
    );
};

export default LedgerPage;
