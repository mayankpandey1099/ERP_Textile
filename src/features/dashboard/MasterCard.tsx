import React from "react";
import styles from "./Dashboard.module.css";
import formatNumber from "../../utils";
const MasterCard: React.FC<any> = ({ data, date }: { data: any, date: Date }) => {
  function sumOfValues(data: any): any {
    const sum = {
      currentMonth: 0,
      previousMonth: 0,
      nextToLastMonth: 0,
      nextToLastMonthTillDate: 0,
      previousMonthTillDate: 0,
    };
    data.forEach((entry: any) => {
      // console.log("entry", entry);
      sum.currentMonth += entry.currentMonth;
      sum.previousMonth += entry.previousMonth;
      sum.previousMonthTillDate += entry.previousMonthTillDate;
      sum.nextToLastMonth += entry.nextToLastMonth;
      sum.nextToLastMonthTillDate += entry.nextToLastMonthTillDate;
    });
    return sum;
  }
  const totalSum = sumOfValues(data);
  const currentDate = new Date(date);
  const currentYear: number = currentDate.getFullYear();
  const currentMonthIndex = currentDate.getMonth();
  const currentDay = currentDate.getDate();
  const startDate = new Date(currentYear, currentMonthIndex, 1);
  const formattedStartDate = `${startDate.getDate().toString().padStart(2, "0")}`;
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const currentMonthOffset = currentMonthIndex;
  const previousMonthOffset = (currentMonthIndex + 11) % 12;
  const nextToLastMonthOffset = (currentMonthIndex + 10) % 12;
  const sumWithMonthNames = {
    totalCurrentMonth: totalSum.currentMonth,
    currentMonthName: `${monthNames[currentMonthOffset]}`,
    totalPreviousMonth: totalSum.previousMonth,
    previousMonthName: monthNames[previousMonthOffset],
    totalPreviousMonthTillDate: totalSum.previousMonthTillDate,
    previousMonthNameTillDate: monthNames[previousMonthOffset],
    totalNextToLastMonth: totalSum.nextToLastMonth,
    nextToLastMonthName: monthNames[nextToLastMonthOffset],
    totalNextToLastMonthTillDate: totalSum.nextToLastMonthTillDate,
    nextToLastMonthNameTillDate: monthNames[nextToLastMonthOffset],
  };
  return (
    <div className="flex flex-col gap-2">
      <div className={`${styles["statistic-card-main"]} primary-bg`}>
      <div className={styles["sales-card-label"]}>{`Total (${formattedStartDate} - ${currentDay.toString().padStart(2, "0")})`}</div>
        <label className={styles["current-month"]}>
          <div className={styles["sales-card-label"]}>
            {sumWithMonthNames.currentMonthName}-
          </div>
          <div className={styles["sales-card-number"]}>
            {formatNumber(Number(sumWithMonthNames?.totalCurrentMonth))}
          </div>
        </label>
        <label className={styles["current-month"]}>
          <div className={styles["sales-card-label"]}>
            {sumWithMonthNames.previousMonthName}-
          </div>
          <div className={styles["sales-card-number"]}>
            {formatNumber(Number(sumWithMonthNames.totalPreviousMonthTillDate))}
          </div>
        </label>
        <label className={styles["current-month"]}>
          <div className={styles["sales-card-label"]}>
            {sumWithMonthNames.nextToLastMonthName}-
          </div>
          <div className={styles["sales-card-number"]}>
            {formatNumber(
              Number(sumWithMonthNames.totalNextToLastMonthTillDate)
            )}
          </div>
        </label>
        <label className={styles["current-month"]}>
          <div className={styles["sales-card-label"]}>
            {sumWithMonthNames.previousMonthName}T-
          </div>
          <div className={styles["sales-card-number"]}>
            {formatNumber(Number(sumWithMonthNames.totalPreviousMonth))}
          </div>
        </label>
        <label className={styles["current-month"]}>
          <div className={styles["sales-card-label"]}>
            {sumWithMonthNames.nextToLastMonthName}T-
          </div>
          <div className={styles["sales-card-number"]}>
            {formatNumber(Number(sumWithMonthNames.totalNextToLastMonth))}
          </div>
        </label>
      </div>
      {data.map((item: any, index: any) => {
        return (
          <div className={`salesdata${index} `} key={`saledata${index}`}>
            <div className={` ${styles["statistic-card-main"]} ${item.masterName === 'KETUL' ? 'ketulbg': item.masterName === 'GDM-D' ? 'gdmdbg' : item.masterName === 'GDM-R' ? 'gdmrbg' : 'primary-bg'}`} key={index}>
            <div className={ `${styles["sales-card-label"]}`}>{item.masterName}</div>
              <label className={styles["current-month"]}>
                <div className={styles["sales-card-label"]}>
                  {sumWithMonthNames.currentMonthName}-
                </div>
                <div className={styles["sales-card-number"]}>
                  {formatNumber(Number(item?.currentMonth))}
                </div>
              </label>
              <label className={styles["current-month"]}>
                <div className={styles["sales-card-label"]}>
                  {sumWithMonthNames.previousMonthNameTillDate}-
                </div>
                <div className={styles["sales-card-number"]}>
                  {formatNumber(Number(item?.previousMonthTillDate))}
                </div>
              </label>
              <label className={styles["current-month"]}>
                <div className={styles["sales-card-label"]}>
                  {sumWithMonthNames.nextToLastMonthNameTillDate}-
                </div>
                <div className={styles["sales-card-number"]}>
                  {formatNumber(Number(item?.nextToLastMonthTillDate))}
                </div>
              </label>
              <label className={styles["current-month"]}>
                <div className={styles["sales-card-label"]}>
                  {sumWithMonthNames.previousMonthName}T-
                </div>
                <div className={styles["sales-card-number"]}>
                  {formatNumber(Number(item?.previousMonth))}
                </div>
              </label>
              <label className={styles["current-month"]}>
                <div className={styles["sales-card-label"]}>
                  {sumWithMonthNames.nextToLastMonthName}T-
                </div>
                <div className={styles["sales-card-number"]}>
                  {formatNumber(Number(item?.nextToLastMonth))}
                </div>
              </label>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MasterCard;