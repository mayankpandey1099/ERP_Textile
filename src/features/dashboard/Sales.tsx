import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { getDailyDataAsync, getTotalMasterDataAsync, getYearlyDataAsync } from "./dasboardAction";
import { Switch, DatePicker } from "antd";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  // Cell,
  ResponsiveContainer,
  LabelList,
  // CartesianGrid, 
  Legend
} from "recharts";
import dayjs from "dayjs";
import MasterCard from "./MasterCard";
import formatNumber from "../../utils";


const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "Novmber",
  "December",
];

interface Entry {
  time: string;
  totalAmount: number;
  wDay: any;
}

interface Item {
  month: number;
  sumNetAmt: number;
}

interface MonthlyTotal {
  wDay: number;
  totalAmount: number;
}

const Boiler: React.FC = () => {
  const [graphDataValue, setGraphDataValue] = useState<any>([]);
  const [RangeDate, setRangeDate] = useState(dayjs(new Date()).format("YYYY-MM-DD"));

  const [togleButton, setTogleButton] = useState(true);
  const dispatch = useAppDispatch();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { yearlyData, dailyData, totalMasterData } = useAppSelector((state: any) => state.dashboard);

  useEffect(() => {
    dispatch(getYearlyDataAsync({ date: RangeDate }));
    dispatch(getDailyDataAsync({ date: RangeDate }));
    dispatch(getTotalMasterDataAsync({ date: RangeDate }));
  }, [RangeDate]);

  useEffect(() => {
    if (dailyData.length > 0 && togleButton) {
      const groupedByDay: Record<string, Entry> = {};
      dailyData.forEach((item: { day: string; sumNetAmt: number }) => {
        const date = item.day.split("T")[0];
        const dayValue = new Date(`${item.day}`);
        const day = dayValue.getUTCDate();
        if (!(date in groupedByDay)) {
          groupedByDay[date] = { time: date, totalAmount: 0, wDay: day };
        }
        groupedByDay[date].totalAmount += item.sumNetAmt;
        groupedByDay[date].totalAmount = Math.round(groupedByDay[date].totalAmount);
      });
  
      const result = Object.values(groupedByDay).map(entry => ({
        ...entry,
        formattedTotalAmount: entry.totalAmount.toLocaleString('en-IN')
      }));
      const sortedResult = result.sort((a, b) => b.wDay - a.wDay);

      setGraphDataValue(sortedResult);  
    }
  }, [dailyData, togleButton]);
  
  useEffect(() => {
    if (yearlyData.length > 0 && !togleButton) {
      const totalsByMonth: Record<number, MonthlyTotal> = {};
      yearlyData.forEach((item: Item) => {
        if (!(item.month in totalsByMonth)) {
          totalsByMonth[item.month] = { wDay: item.month, totalAmount: 0 };
        }
        totalsByMonth[item.month].totalAmount += item.sumNetAmt;
        totalsByMonth[item.month].totalAmount = Math.round(totalsByMonth[item.month].totalAmount);
      });
  
      const result = Object.values(totalsByMonth).map(entry => ({
        ...entry,
        formattedTotalAmount: entry.totalAmount.toLocaleString('en-IN')
      }));
      const sortedResult = result.sort((a, b) => b.wDay - a.wDay);

      setGraphDataValue(sortedResult);    
    }
  }, [yearlyData, togleButton]);
  

  const onChange = (checked: any): void => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setTogleButton(checked);
  };

  const formatXAxis = (value: any): string => {
    return formatNumber(Number(value));
  };


  const disabledDate = (current: any): boolean => {
    if (togleButton) {
      return current.isAfter(dayjs(Date.now()).endOf("month"));
    } else {
      return current.isAfter(dayjs(Date.now()).endOf("year"));
    }
  };

  const TodayDateLabel = (): string => {
    let currentDate = new Date();
    if (RangeDate !== "") {
      currentDate = new Date(RangeDate);
    }
    let currentDay = currentDate.getDate();
    if (RangeDate !== "" && currentDate.getMonth() !== new Date().getMonth()) {
      const firstDayOfNextMonth = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        1
      );
      const lastDayOfMonth = new Date(firstDayOfNextMonth.getTime() - 1);
      currentDay = lastDayOfMonth.getDate();
    }
    let dateRangeText = "1st - " + currentDay;
    if (currentDay >= 11 && currentDay <= 13) {
      dateRangeText += "th";
    } else {
      switch (currentDay % 10) {
        case 1:
          dateRangeText += "st";
          break;
        case 2:
          dateRangeText += "nd";
          break;
        case 3:
          dateRangeText += "rd";
          break;
        default:
          dateRangeText += "th";
          break;
      }
    }
    dateRangeText +=
      " " + currentDate.toLocaleString("en-US", { month: "long" });
    return dateRangeText;
  };

  const CustomLabel = (props: any) => {
    const { x, y, width, height, value, formatter } = props;
    const position = value < 5_000_000 ? "right" : "inside"; 
  
    return (
      <text
        x={position === "right" ? x + width + 5 : x + width / 2}
        y={y + height / 2}
        fill="black"
        textAnchor={position === "right" ? "start" : "middle"}
        dominantBaseline="central"
        fontSize={14}
        fontWeight="bold"
      >
      {formatter ? formatter(value) : value.toLocaleString()}
      </text>
    );
  };
   
  const maxBarHeight = 80;
  const calculatedBarSize = Math.min(maxBarHeight, 1000 / graphDataValue.length);
  
  return (
    <div className="w-full h-full p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="md:w-3/4 w-full">
            <div className="flex flex-col items-center md:items-start">
              <h2 className="text-2xl font-semibold">Sales</h2>
              <div className="flex items-center gap-2 mt-2">
                <label className="text-sm">Monthly</label>
                <Switch defaultChecked onChange={onChange} />
                <label className="text-sm">Daily</label>
              </div>
            </div>
            <div className="flex flex-col items-center mt-4 w-full">
              <ResponsiveContainer width="100%" height={window.innerWidth < 768 ? 350 : 600}>
                <BarChart
                  width={600}
                  height={500}
                  data={graphDataValue}
                  layout="vertical"
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <XAxis
                    type="number"
                    domain={[0, "dataMax + 100000"]}
                    tickFormatter={formatXAxis}
                    tickCount={10}
                  />
                  <YAxis type="category" dataKey="wDay" />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="totalAmount"
                    fill="rgb(97,188,185)"
                    barSize={calculatedBarSize}
                  >
                    <LabelList
                      content={(props) => (
                        <CustomLabel {...props} formatter={formatXAxis} />
                      )}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="md:w-1/4 w-full flex flex-col items-center md:items-start">
            <h3 className="text-lg font-medium">
              {togleButton ? TodayDateLabel() : financialYearLabel(RangeDate, false)}
            </h3>
            <DatePicker
              className="w-full mt-2 p-2 border border-gray-300 rounded-lg"
              value={RangeDate !== "" ? dayjs(RangeDate) : null}
              picker={togleButton ? "month" : "year"}
              onChange={(value) => {
                const selectedDate = dayjs(value).isValid()
                  ? dayjs(value).format("YYYY-MM-DD")
                  : null;
                if (selectedDate !== null && dayjs(selectedDate).isAfter(dayjs(), "day")) {
                  setRangeDate(dayjs().format("YYYY-MM-DD"));
                } else if (selectedDate !== null) {
                  setRangeDate(selectedDate);
                }
              }}
              placeholder=""
              disabledDate={disabledDate}
            />
            <div className="w-full mt-4 p-3 bg-white shadow-lg rounded-lg">
              <MasterCard data={totalMasterData} date={RangeDate} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );  
};

export default Boiler;


export const financialYearLabel = (
  RangeDate: string,
  past: boolean
): string => {
  let currentDate = new Date();
  if (RangeDate !== "") {
    currentDate = new Date(RangeDate);
  }
  const currentMonthIndex = currentDate.getMonth();
  let currentYear = "";
  if (!past) {
    currentYear = currentDate.getFullYear().toString().slice(2);
  } else {
    const lastyear = currentDate;
    lastyear.setFullYear(currentDate.getFullYear() - 1);
    currentYear = lastyear.getFullYear().toString().slice(2);
  }
  const startMonth = monthNames[3];
  const currentMonth = monthNames[currentMonthIndex];

  if (
    new Date(currentDate.getFullYear(), 3, currentDate.getDate()).getTime() >
    currentDate.getTime()
  ) {
    const lastyearDate = currentDate;
    lastyearDate.setFullYear(currentDate.getFullYear() - 1);
    const lastyear = lastyearDate.getFullYear().toString().slice(2);
    return `${startMonth}/${lastyear} - ${currentMonth}/${currentYear}`;
  }

  return `${startMonth} - ${currentMonth} / ${currentYear}`;
};