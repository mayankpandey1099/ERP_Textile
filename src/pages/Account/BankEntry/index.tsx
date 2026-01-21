import React from 'react'

import { Tabs } from 'antd';
import BankEntryForm from '../../../features/accounts/bankEntry/BankEntryForm';
import BankEntryList from '../../../features/accounts/bankEntry/BankEntryList';

const BankEntryAccountPage : React.FC = () => {
  const onChange = (key: any): void => {
    console.log(key);
  };

  const items = [
    {
      key: '1',
      label: 'Add',
      children:<BankEntryForm />
    },
    {
      key: '2',
      label: 'View',
      children:<BankEntryList/>
    }
  ];

  return (
    <div className='m-3 p-3 bg-white rounded-lg'>
      <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
    </div>
  )
}

export default BankEntryAccountPage;