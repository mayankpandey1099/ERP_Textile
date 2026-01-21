import React from 'react'

import { Tabs } from 'antd';
import DepartmentForm from '../../../features/accounts/department/DepartmentForm';
import DepartmentList from '../../../features/accounts/department/DepartmentList';

const DepartmentAccountPage : React.FC = () => {
  const onChange = (key: any): void => {
    console.log(key);
  };

  const items = [
    {
      key: '1',
      label: 'Add',
      children:<DepartmentForm/>
    },
    {
      key: '2',
      label: 'List',
      children:<DepartmentList/>
    },
  ];

  return (
    <div className='m-3 p-3 bg-white rounded-lg'>
      <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
    </div>
  )
}

export default DepartmentAccountPage;