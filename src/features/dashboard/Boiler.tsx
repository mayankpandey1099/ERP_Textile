import { Input } from 'antd';
import React, { useEffect, useState } from 'react'
import { Chart } from "react-google-charts";

// import { getBoilerData } from './slice';
import { getBoilerDataAsync } from './dasboardAction';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';

interface YourDataItem {
  createdDate: string;
}

const Dashboard : React.FC = () => {

  const optionsPressure = {
    colors: ["#FC817C"],
  };
  const optionsTemperature = {
    colors: ["#EEE19B"],
  };
  const optionsDiff = {
    colors: ["#A9E7FE"],
  };

  const today = new Date().toISOString().split("T")[0];
  const dispatch = useAppDispatch();
  const [dateShow, setDataShow] = useState(today);

  const [boilerChartPressure, setBoilerChartPressure] = useState<any>([
    "Time",
    "Pressure",
  ]);
  const [boilerChartTemperature, setBoilerChartTemperature] = useState<any>([
    "Time",
    "Temperature",
  ]);
  const [boilerChartDifference, setBoilerChartDifference] = useState<any>([
    "Time",
    "Difference",
  ]);

  const { boilerData } = useAppSelector((state:any) => state.dashboard);

  useEffect(()=>{
    dispatch(getBoilerDataAsync(dateShow))
  },[])

  useEffect(() => {
    if (boilerData !== undefined) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const sortedData = bubbleSort(boilerData.slice());
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const filteredDataPressure = sortedData.map((obj:any) => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        const dateObject = new Date(obj.createdDate);
        const hour = dateObject.getHours();
        return [hour, obj.pressure];
      });
  
      const filteredDataTemperature = sortedData.map((obj:any) => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        const dateObject = new Date(obj.createdDate);
        const hour = dateObject.getHours();
        return [hour, obj.temperature];
      });
  
      const filteredDataDifference = sortedData.map((obj:any) => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        const dateObject = new Date(obj.createdDate);
        const hour = dateObject.getHours();
        return [hour, obj.diff];
      });
  
      const dataArrayPressure = [["Time", "Pressure"], ...filteredDataPressure];
      const dataArrayTemperature = [
        ["Time", "FM Temperature"],
        ...filteredDataTemperature,
      ];
      const dataArrayDifference = [
        ["Time", "Difference (1 Unit/ 1000 lit)"],
        ...filteredDataDifference,
      ];
  
      setBoilerChartPressure(dataArrayPressure);
      setBoilerChartTemperature(dataArrayTemperature);
      setBoilerChartDifference(dataArrayDifference);
    }
  }, [boilerData]);

  function bubbleSort<T extends YourDataItem>(arr: T[]): T[] {
    const len = arr.length;
    for (let i = 0; i < len - 1; i++) {
      for (let j = 0; j < len - 1 - i; j++) {
        const dateObjectA = new Date(arr[j].createdDate);
        const hourA = dateObjectA.getHours();

        const dateObjectB = new Date(arr[j + 1].createdDate);
        const hourB = dateObjectB.getHours();

        if (hourA > hourB) {
          // Swap elements if they are in the wrong order
          const temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
        }
      }
    }

    return arr;
  }

  const handleInputChange = (e: any): string => {
    const value = e.target.value;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setDataShow(value);
    dispatch(getBoilerDataAsync(value));
    return "someString";
  };

  return (
    <div
    className="dashboard-content p-5 flex flex-col">
    <Input
      type="date"
      className="w-64 mb-5"
      defaultValue={dateShow}
      value={dateShow}
      onChange={(e) => handleInputChange(e)}
    />

    {boilerData.length > 0 ? (
      <div className="flex w-full flex-wrap">
        <div className="w-1/2">
          <Chart
            chartType="Bar"
            width="100%"
            height="350px"
            data={boilerChartPressure}
            options={optionsPressure}
          />
        </div>
        <div className="w-1/2">
          <Chart
            chartType="Bar"
            width="100%"
            height="350px"
            data={boilerChartTemperature}
            options={optionsTemperature}
          />
        </div>
        <div className="w-1/2">
          <Chart
            chartType="Bar"
            width="100%"
            height="350px"
            data={boilerChartDifference}
            options={optionsDiff}
          />
        </div>
      </div>
    ) : (
      <></>
    )}
  </div>
  )
}

export default Dashboard
