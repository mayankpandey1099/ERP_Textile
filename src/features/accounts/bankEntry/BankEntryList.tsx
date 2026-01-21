import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { getBankEntryView, getBankDataAsync } from "../slice"; // Assuming you have a slice for banks
import "../../stockbatch/View/view.css";
import { Pagination, Spin, Select } from "antd";

const { Option } = Select;

const BankEntryList: React.FC = () => {
  const [selectedBank, setSelectedBank] = useState<number | null>(null);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const dispatch = useAppDispatch();
  const { bankEntryData, isLoading, bankData } = useAppSelector((state: any) => state.account);

  useEffect(() => {
    dispatch(getBankDataAsync());
  }, [dispatch]);

  useEffect(() => {
  }, [bankData, bankEntryData]);

  useEffect(() => {
    if (selectedBank) {
      const requestData = {
        bankAccountId: selectedBank,
        pageNo,
        perPage: pageSize,
      };
      dispatch(getBankEntryView(requestData));
    }
  }, [dispatch, selectedBank, pageNo, pageSize]);

  const handlePageChange = (page: number, size: number) => {
    setPageNo(page);
    setPageSize(size);
  };

  return (
    <div className="table-data rounded-md">
      <div className="mb-4">
        <Select
          placeholder="Select a Bank"
          className="w-1/4"
          onChange={(value) => setSelectedBank(value)}
          value={selectedBank}
        >
          {bankData?.map((bank: any) => (
            <Option key={bank.id} value={bank.id}>
              {bank.bankName}
            </Option>
          ))}
        </Select>
      </div>

      {selectedBank && (
        <>
          {isLoading ? (
            <div className="text-center py-10">
              <Spin size="large" />
            </div>
          ) : (
            <>
              <table className="custom-table overflow-hidden rounded-md">
                <thead>
                  <tr>
                    <th className="w-30px">S.No</th>
                    <th className="w-150px">Date</th>
                    <th className="w-150px">Particular</th>
                    <th className="w-150px">Debit</th>
                    <th className="w-150px">Credit</th>
                    <th className="w-150px">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {bankEntryData?.list?.length > 0 ? (
                    bankEntryData.list.map((item: any, index: number) => {
                      const dateObject = new Date(item.date);
                      const day = dateObject.getUTCDate();
                      const month = dateObject.getUTCMonth() + 1;
                      const year = dateObject.getUTCFullYear();
        
                      const formattedDay = day < 10 ? `0${day}` : `${day}`;
                      const formattedMonth = month < 10 ? `0${month}` : `${month}`;
                      const formattedDate = `${formattedDay}-${formattedMonth}-${year}`;
                      return (
                        <tr key={index}>
                          <td>{index + 1 + (pageNo - 1) * pageSize}</td>
                          <td>{formattedDate}</td>
                          <td>{item.particulars || "N/A"}</td>
                          <td>{item.debit}</td>
                          <td>{item.credit}</td>
                          <td>{item.balance}</td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="text-center py-5">
                        No data available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              {bankEntryData?.list?.length > 0 && (
                <Pagination
                  current={pageNo}
                  total={bankEntryData.list.total}
                  pageSize={pageSize}
                  pageSizeOptions={["20", "50", "100"]}
                  onChange={handlePageChange}
                  className="text-right m-30px"
                />
              )}
            </>
          )}
        </>
      )}
    </div>
  );
};

export default BankEntryList;

