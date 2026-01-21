import React from 'react'

import { Tabs } from 'antd';
import ExpenseForm from '../../../features/accounts/expense/ExpenseForm';
import ExpenseList from '../../../features/accounts/expense/ExpenseList';

const ExpenseAccountPage : React.FC = () => {
  const onChange = (key: any): void => {
    console.log(key);
  };

  const items = [
    {
      key: '1',
      label: 'Add',
      children:<ExpenseForm />
    },
    {
      key: '2',
      label: 'View',
      children:<ExpenseList />
    }
  ];

  return (
    <div className='m-3 p-3 bg-white rounded-lg'>
      <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
    </div>
  )
}

export default ExpenseAccountPage;