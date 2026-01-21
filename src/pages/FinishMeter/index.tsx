import React, { useEffect } from 'react'

// import { Tabs } from 'antd';
import FinishMeter from '../../features/finishMeter/FinishMeter'
// import BillGenerated from '../../features/finishMeter/BillGenerated';
import { useAppDispatch } from '../../redux/hooks';
import { getFinishMtrActionEmpty } from '../../features/finishMeter/slice';

const FinishMeterPage : React.FC = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // This runs after every render
    dispatch(getFinishMtrActionEmpty())
  });


  // const onChange = (key: any): void => {
  //   console.log(key)
  //   dispatch(getFinishMtrActionEmpty())
  // };

  // const items = [
  //   {
  //     key: '1',
  //     label: 'Finish Meter',
  //     children:<FinishMeter />
  //   },
  //   // {
  //   //   key: '2',
  //   //   label: 'Bill Generated',
  //   //   children:<BillGenerated />
  //   // },
  // ];

  return (
    <div className='m-3 p-3 bg-white rounded-lg'>
      {/* <Tabs defaultActiveKey="1" items={items} onChange={onChange} /> */}
      <FinishMeter />
    </div>
  )
}

export default FinishMeterPage
