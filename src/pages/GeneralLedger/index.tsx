import React from 'react'
import { Tabs } from "antd";
import GeneralLedger from "../../features/generalLedger/generalLedger";
import LedgerDisplay from '../../features/ledgerDisplay/LedgerDisplay';

const GeneralLedgerPage: React.FC = () => {
    const items = [
        {
            key: "1",
            label: "Add",
            children: <GeneralLedger />,
        },
        {
            key: "2",
            label: "Ledger Display",
            children: <LedgerDisplay />,
        },
    ];

    return (
        <div className='m-3 p-3 bg-white rounded-lg'>
            <Tabs defaultActiveKey="1" items={items} />
        </div>
    );
};

export default GeneralLedgerPage;