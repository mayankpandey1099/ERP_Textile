import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { SearchOutlined, CloseOutlined, EditOutlined } from "@ant-design/icons";
import "./../../stockbatch/View/view.css";
import { Input, Pagination, Spin } from "antd";
import { postQualityViewAsync } from "../QualityAction";
import { useNavigate } from "react-router-dom";
import { setPageNo } from "../slice";

const ViewQuality: React.FC = () => {
  const [isSearchOpenParty, setIsSearchOpenParty] = useState(true);
  const [isSearchOpenMaster, setIsSearchOpenMaster] = useState(true);
  const [isSearchOpenQualityCode, setIsSearchOpenQualityCode] = useState(true);
  const [pageSize, setPageSize] = useState(20);
  const [allField, setAllField] = useState({});

  const [partyName, setPartyName] = useState("");
  const [qualityCode, setQualityCode] = useState("");
  const [masterName, setMasterName] = useState("");

  const dispatch = useAppDispatch();
  const { dataView, viewLoading, pageNo } = useAppSelector((state: any) => state.quality);
  const navigate = useNavigate();

  useEffect(() => {
    const data = { ...allField, pageNo, perPage: pageSize };
    dispatch(postQualityViewAsync(data));
  }, [allField]);

  const handlePageChange = (pageNumber: any, pageSize: any): void => {
    dispatch(setPageNo(pageNumber));
    setPageSize(pageSize);
    const data = { ...allField, pageNo: pageNumber, perPage: pageSize };
    dispatch(postQualityViewAsync(data));
  };

  const handleKeyPress = (e: any): void => {
    if (e.key === "Enter") {
      if (partyName.length > 2) {
        setAllField((pre) => {
          return { ...pre, partyName };
        });
      }
      if (qualityCode.length > 2) {
        setAllField((pre) => {
          return { ...pre, qualityCode };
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
    <div className="table-data rounded-md">
      <table className="custom-table overflow-hidden rounded-md">
        <thead>
          <tr>
            <th className="w-30px">S.No</th>
            <th className="w-150px">
              {isSearchOpenQualityCode ? (
                <div className="flex items-center justify-between">
                  <span>Quality Code</span>
                  <span
                    onClick={() => {
                      setIsSearchOpenQualityCode(false);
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
                      setQualityCode(e.target.value);
                    }}
                    className="w-full p-1 box-border"
                  />
                  <span
                    onClick={() => {
                      setIsSearchOpenQualityCode(true);
                      setQualityCode("");
                      if (qualityCode.length > 2) {
                        setAllField((pre) => {
                          return { ...pre, qualityCode: "" };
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
              {isSearchOpenParty ? (
                <div className="flex items-center justify-between">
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
                <div className="flex items-center justify-between">
                  <Input
                    type="text"
                    placeholder="Search..."
                    onPressEnter={handleKeyPress}
                    onChange={(e) => {
                      setPartyName(e.target.value);
                    }}
                    className="w-full p-1 box-border"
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
            <th className="w-100px">Party Code</th>
            <th className="w-90px">Inward Unit</th>
            <th className="w-90px" >Billing Unit</th>
            <th className="w-90px" >Rate</th>
            <th className="w-150px">
              {isSearchOpenMaster ? (
                <div className="flex items-center justify-between">
                  <span>Master Name</span>
                  <span
                    onClick={() => {
                      setIsSearchOpenMaster(false);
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
                      setMasterName(e.target.value);
                    }}
                     className="w-full p-1 box-border"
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
            </tr>
          </tbody>
        )}
        {viewLoading === false && (
          <tbody>
            {dataView?.list?.map((item: any, index: any) => {
              return (
                <tr key={index}>
                  <td>{(+index + 1) + (pageNo-1)*pageSize}</td>
                  <td>{item.qualityCode}</td>
                  <td>{item.partyName}</td>
                  <td>{item.partyCode}</td>
                  <td>{item.inwardUnit}</td>
                  <td>{item.billingUnit}</td>
                  <td>{item.rate}</td>
                  <td>{item.mastername}</td>
                  <td className="cursor-pointer text-base" ><EditOutlined onClick={() => { navigate(`/quality/edit-quality/${item.id}?page=${pageNo}`, { state: { partyId: item.partyId } }) }} /></td>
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
        className={`${viewLoading ? 'hidden' : 'block'} text-right m-[30px]`}
      />
    </div>
  );
};

export default ViewQuality;
