import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { SearchOutlined, CloseOutlined, EditOutlined } from "@ant-design/icons";
import "./../../stockbatch/View/view.css";
import { Input, Pagination, Spin } from "antd";
import { postPartyViewAsync } from "../PartyAction";
import { useNavigate } from "react-router-dom";
import { setPageNo } from "../slice";

const ViewParty: React.FC = () => {
  const [isSearchOpenParty, setIsSearchOpenParty] = useState(true);
  const [isSearchOpenMaster, setIsSearchOpenMaster] = useState(true);
  const [isSearchOpenPartyCode, setIsSearchOpenPartyCode] = useState(true);
  const [isSearchOpenCity, setIsSearchOpenCity] = useState(true);
  const [pageSize, setPageSize] = useState(20);
  const [allField, setAllField] = useState({});
  const navigate = useNavigate();
  const [partyName, setPartyName] = useState("");
  const [partyCode, setPartyCode] = useState("");
  const [city, setCity] = useState("");
  const [masterName, setMasterName] = useState("");

  const dispatch = useAppDispatch();
  const { dataView, viewLoading, pageNo } = useAppSelector((state: any) => state.party);

  useEffect(() => {
    const data = { ...allField, pageNo, perPage: pageSize };
    dispatch(postPartyViewAsync(data));
  }, [allField]);

  const handlePageChange = (pageNumber: any, pageSize: any): void => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    dispatch(setPageNo(pageNumber));
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setPageSize(pageSize);
    const data = { ...allField, pageNo: pageNumber, perPage: pageSize };
    dispatch(postPartyViewAsync(data));
  };

  const handleKeyPress = (e: any): void => {
    if (e.key === "Enter") {
      if (partyName.length > 2) {
        setAllField((pre) => {
          return { ...pre, partyName };
        });
      }
      if (partyCode.length > 2) {
        setAllField((pre) => {
          return { ...pre, partyCode };
        });
      }
      if (city.length > 1) {
        setAllField((pre) => {
          return { ...pre, city };
        });
      }
      if (masterName.length > 2) {
        setAllField((pre) => {
          return { ...pre, masterName };
        });
      }
    }
  };

  return (
    <div  className='p-3 bg-white rounded-lg'>
    <div className="table-data rounded-md">
      <table className="custom-table overflow-hidden rounded-md">
        <thead>
          <tr>
            <th className="w-30px">S.No</th>
            <th className="w-70px">
              {isSearchOpenPartyCode ? (
                <div className="flex items-center justify-between">
                  <span>Party Code</span>
                  <span
                    onClick={() => {
                      setIsSearchOpenPartyCode(false);
                    }}
                  >
                    <SearchOutlined className="ml-2" />
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <Input
                    type="text"
                    placeholder="Search..."
                    onPressEnter={handleKeyPress}
                    onChange={(e) => {
                      setPartyCode(e.target.value);
                    }}
                    className="w-full p-5px box-border"
                  />
                  <span
                    onClick={() => {
                      setIsSearchOpenPartyCode(true);
                      setPartyCode("");
                      if (partyCode.length > 2) {
                        setAllField((pre) => {
                          return { ...pre, partyCode: "" };
                        });
                      }
                    }}
                  >
                    <CloseOutlined className="ml-2" />
                  </span>
                </div>
              )}
            </th>
            <th className="w-300px">
              {isSearchOpenParty ? (
                <div
                  className="flex items-center justify-between"
                >
                  <span>Party Name</span>
                  <span
                    onClick={() => {
                      setIsSearchOpenParty(false);
                    }}
                  >
                    <SearchOutlined className="ml-2" />
                  </span>
                </div>
              ) : (
                <div
                  className="flex items-center justify-between"
                >
                  <Input
                    type="text"
                    placeholder="Search..."
                    onPressEnter={handleKeyPress}
                    onChange={(e) => {
                      setPartyName(e.target.value);
                    }}
                    className="w-full p-5px box-border"
                  />
                  <span
                    onClick={() => {
                      setIsSearchOpenParty(true);
                      setPartyName("");
                      if (partyName.length > 2) {
                        setAllField((pre) => {
                          return { ...pre, partyName: "" };
                        });
                      }
                    }}
                  >
                    <CloseOutlined className="ml-2" />
                  </span>
                </div>
              )}
            </th>
            <th className="w-250px">
              {isSearchOpenCity ? (
                <div
                  className="flex items-center justify-between"
                >
                  <span>City</span>
                  <span
                    onClick={() => {
                      setIsSearchOpenCity(false);
                    }}
                  >
                    <SearchOutlined className="ml-2"/>
                  </span>
                </div>
              ) : (
                <div
                  className="flex items-center justify-between"
                >
                  <Input
                    type="text"
                    placeholder="Search..."
                    onPressEnter={handleKeyPress}
                    onChange={(e) => {
                      setCity(e.target.value);
                    }}
                    className="w-full p-5px box-border"
                  />
                  <span
                    onClick={() => {
                      setIsSearchOpenCity(true);
                      setCity("");
                      if (city.length > 2) {
                        setAllField((pre) => {
                          return { ...pre, city: "" };
                        });
                      }
                    }}
                  >
                    <CloseOutlined className="ml-2" />
                  </span>
                </div>
              )}
            </th>
            <th className="w-120px">Contact No</th>
            <th className="w-70px">Payment Days Limit</th>
            <th className="w-70px" >Discount</th>
            <th className="w-150px">
              {isSearchOpenMaster ? (
                <div className="flex items-center justify-between">
                  <span>Master Name</span>
                  <span
                    onClick={() => {
                      setIsSearchOpenMaster(false);
                    }}
                  >
                    <SearchOutlined className="ml-2"/>
                  </span>
                </div>
              ) : (
                <div
                  className="flex items-center justify-between"
                >
                  <Input
                    type="text"
                    placeholder="Search..."
                    onPressEnter={handleKeyPress}
                    onChange={(e) => {
                      setMasterName(e.target.value);
                    }}
                    className="w-full p-5px box-border"
                  />
                  <span
                    onClick={() => {
                      setIsSearchOpenMaster(true);
                      setMasterName("");
                      if (masterName.length > 2) {
                        setAllField((pre) => {
                          return { ...pre, masterName: "" };
                        });
                      }
                    }}
                  >
                    <CloseOutlined className="ml-2" />
                  </span>
                </div>
              )}
            </th>
            <th className="w-100px">Block Billing</th>
            <th className="w-100px text-center">Action</th> 
          </tr>
        </thead>
        {viewLoading === true && (
          <tbody>
            <tr>
              <td className="text-center">
                <Spin />
              </td>
              <td className="text-center">
                <Spin />
              </td>
              <td className="text-center">
                <Spin />
              </td>
              <td className="text-center">
                <Spin />
              </td>
              <td className="text-center">
                <Spin />
              </td>
              <td className="text-center">
                <Spin />
              </td>
              <td className="text-center">
                <Spin />
              </td>
              <td className="text-center">
                <Spin />
              </td>
              <td className="text-center">
                <Spin />
              </td>
              <td className="text-center">
                <Spin />
              </td>
            </tr>
          </tbody>
        )}
        {viewLoading === false && (
          <tbody>
            {dataView?.list?.map((item: any, index: any) => {
              return (
                <tr key={index}>
                  <td>{+index + 1 + (pageNo - 1) * pageSize}</td>
                  <td>{item.partyCode}</td>
                  <td>{item.partyName}</td>
                  <td>{item.city}</td>
                  <td>{item.contactNo}</td>
                  <td>{item.paymentDaysLimit}</td>
                  <td>{item.discount}</td>
                  <td>{item.mastername}</td>
                  <td>{item.blockBilling}</td>
                  <td className="cursor-pointer text-base" ><EditOutlined onClick={() => { navigate(`/party/edit-party/${item.id}?page=${pageNo}`) }} /></td>
                </tr>
              );
            })}
          </tbody>
        )}
      </table>
      <Pagination
        defaultCurrent={pageNo}
        total={dataView.total}
        pageSize={pageSize}
        pageSizeOptions={["20", "50", "100"]}
        onChange={handlePageChange}
        className={`${viewLoading ? 'hidden' : 'block'} text-right m-30px`}
      />
    </div>
    </div>
  );
};

export default ViewParty;