import React, { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { getStockViewDataAsync, printJobCardByLotNo } from "../stockBatchAction";
import { SearchOutlined, CloseOutlined, EditOutlined } from "@ant-design/icons";
import "./view.css";
import { Input, Pagination, Spin } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import FunctionalComponentToPrint from "../StockInward/ComponentToPrint";
import { useReactToPrint } from "react-to-print";
import { getStockDivideValueAction } from "../slice";

const ViewStock: React.FC = () => {
  const navigate = useNavigate();
  const [isSearchOpenParty, setIsSearchOpenParty] = useState(true);
  const [isSearchOpenMaster, setIsSearchOpenMaster] = useState(true);
  const [isSearchOpenPChallan, setIsSearchOpenPChallan] = useState(true);
  const [isSearchOpenQuality, setIsSearchOpenQualityParty] = useState(true);
  // const [isSearchOpenDate, setIsSearchOpenQualityDate] = useState(true);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [allField, setAllField] = useState({});

  const [partyName, setPartyName] = useState("");
  const [qualityCode, setQualityCode] = useState("");
  const [pChallan, setPChallan] = useState("");
  const [masterName, setMasterName] = useState("");
  // const [challanDate, setChallanDate] = useState("");
  const [headercolor, setheadercolor] = useState<string[]>([]);
  const componentRef = useRef<HTMLDivElement>(null);

  const dispatch = useAppDispatch();
  const { dataView, viewLoading, dataPrint, lotPrintLoading } = useAppSelector((state: any) => state.stock);
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const savedPage = query.get("page");

  useEffect(() => {
    if(savedPage){
      setPageNo(Number(savedPage));
    }
    const data = { ...allField, pageNo, perPage: pageSize };
    dispatch(getStockViewDataAsync(data));
  }, [allField]);

  const handlePageChange = (pageNumber: any, pageSize: any): void => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setPageNo(pageNumber);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    setPageSize(pageSize);
    const data = { ...allField, pageNo: pageNumber, perPage: pageSize };
    dispatch(getStockViewDataAsync(data));
  };

  const handleKeyPress = (e: any): void => {
    if (e.key === "Enter") {
      if (partyName.length > 2) {
        setAllField((pre) => {
          return { ...pre, partyName };
        });
      }
      if (qualityCode.length > 1) {
        setAllField((pre) => {
          return { ...pre, qualityCode };
        });
      }
      if (pChallan.length > 2) {
        setAllField((pre) => {
          return { ...pre, pChallan };
        });
      }
      if (masterName.length > 2) {
        setAllField((pre) => {
          return { ...pre, masterName };
        });
      }
      // if (challanDate.length > 2) {
      //   setAllField((pre) => {
      //     return { ...pre, challanDate: challanDate };
      //   });
      // }
    }
  };

  const handlePrintJobCard = (lotNo: any)=>{
     dispatch(printJobCardByLotNo(lotNo))
  }

  useEffect(() => {
      if (
        dataPrint !== undefined &&
        dataPrint !== null &&
        Object.keys(dataPrint).length !== 0
      ) {
        if (dataPrint.masterName === "GDM-D") {
          setheadercolor(["rgb(255,252,243)", "rgb(255, 242, 204)"]);
        } else if (dataPrint.masterName === "KETUL") {
          setheadercolor(["rgb(243,252,255)", "rgb(224, 247, 255)"]);
        } else if (dataPrint.masterName === "GDM-R") {
          setheadercolor(["rgb(255,243,249)", "rgb(255, 224, 240)"]);
        } else {
          setheadercolor(["rgb(245,255,243)", "rgb(230, 255, 224)"]);
        }
        handlePrint();
        dispatch(getStockDivideValueAction())
      }
    }, [dataPrint]);

  const handlePrint = useReactToPrint({
      contentRef: componentRef,
      pageStyle: `
      @page {
        size: A5;
        margin: 10mm;
      }
      @media print {
        body {
          -webkit-print-color-adjust: exact;
          color-adjust: exact;
        }
        .print-container {
          width: 100%;
          height: 100%;
        }
      }`,
    });

  return (
    <div className=''>
      <div className="hidden">
        <FunctionalComponentToPrint
          ref={componentRef}
          headercolor={headercolor}
        />
      </div>
      <div className="table-data rounded-md">
        <table className="custom-table overflow-hidden rounded-md">
          <thead>
            <tr>
              <th className="w-30px">S.No</th>
              <th className="w-100px">Challan Date</th>

              <th className="w-150px">
                {isSearchOpenParty ? (
                  <div className="flex items-center justify-between">
                    <span>Party Name</span>
                    <span
                      onClick={() => {
                        setIsSearchOpenParty(false);
                      }}
                    >
                      <SearchOutlined className="ml-[8px]" />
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
                      className="w-full p-[5px] box-border"/>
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
                      <CloseOutlined className="ml-[8px]" />
                    </span>
                  </div>
                )}
              </th>
              <th className="w-150px">
                {isSearchOpenQuality ? (
                  <div className="flex items-center justify-between">
                    <span>Quality Code</span>
                    <span
                      onClick={() => {
                        setIsSearchOpenQualityParty(false);
                        setPChallan("");
                      }}
                    >
                      <SearchOutlined className="ml-[8px]" />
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
                      className="w-full p-[5px] box-border" />
                    <span
                      onClick={() => {
                        setIsSearchOpenQualityParty(true);
                        setQualityCode("");
                        if (qualityCode.length > 2) {
                          setAllField((pre) => {
                            return { ...pre, qualityCode: "" };
                          });
                        }
                      }}
                    >
                      <CloseOutlined className="ml-[8px]" />
                    </span>
                  </div>
                )}
              </th>
              <th className="w-150px">
                {isSearchOpenPChallan ? (
                  <div className="flex items-center justify-between">
                    <span>P Challan</span>
                    <span
                      onClick={() => {
                        setIsSearchOpenPChallan(false);
                      }}
                    >
                      <SearchOutlined className="ml-[8px]" />
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <Input
                      type="text"
                      placeholder="Search..."
                      onPressEnter={handleKeyPress}
                      onChange={(e) => {
                        setPChallan(e.target.value);
                      }}
                      className="w-full p-[5px] box-border" />
                    <span
                      onClick={() => {
                        setIsSearchOpenPChallan(true);
                        setPChallan("");
                        if (pChallan.length > 2) {
                          setAllField((pre) => {
                            return { ...pre, pChallan: "" };
                          });
                        }
                      }}
                    >
                      <CloseOutlined className="ml-[8px]" />
                    </span>
                  </div>
                )}
              </th>
              <th className="w-200px">Lot No</th>

              <th className="w-90px">
                {isSearchOpenMaster ? (
                  <div className="flex items-center justify-between">
                    <span>Master Name</span>
                    <span
                      onClick={() => {
                        setIsSearchOpenMaster(false);
                      }}
                    >
                      <SearchOutlined className="ml-[8px]" />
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
                      className="w-full p-[5px] box-border" />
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
                      <CloseOutlined className="ml-[8px]" />
                    </span>
                  </div>
                )}
              </th>
              <th className="w-30px">Action</th>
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
              </tr>
            </tbody>
          )}
          {viewLoading === false && (
            <tbody>
              {dataView?.list?.map((item: any, index: any) => {
                // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                const dateObject = new Date(item.g_challanDate);
                const day: number = dateObject.getUTCDate();
                const month: number = dateObject.getUTCMonth() + 1;
                const year: number = dateObject.getUTCFullYear();
                const formattedDay: string =
                  day < 10 ? "0" + String(day) : String(day);
                const formattedMonth: string =
                  month < 10 ? "0" + String(month) : String(month);
                const formattedDate: string = `${formattedDay}-${formattedMonth}-${year}`;

                const strChallan = item.pChallans;
                const arrPChallan = strChallan.split(",");
                const pChallan = arrPChallan.map((item: any) => {
                  return (
                    <div
                      key={item}
                      className="border-primary border px-1 py-1 rounded-md">
                      {item}
                    </div>
                  );
                });

                const strLot = item.lotNos;
                const arrLot = strLot.split(",");
                const lotNo = (
                  <div className="flex flex-wrap gap-2">
                    {arrLot.map((item: any) => {
                      return (
                        <span
                          key={item}
                          className={`border-primary border px-1 py-1 rounded-md cursor-pointer ${lotPrintLoading ? 'pointer-events-none opacity-50' : ''
                            }`}
                          onClick={() => handlePrintJobCard(item)}
                          aria-disabled={lotPrintLoading}
                        >
                          {item}
                        </span>
                      );
                    })}
                  </div>
                );


                return (
                  <tr key={index}>
                    <td>{(+index + 1) + (pageNo - 1) * pageSize}</td>
                    <td>{formattedDate}</td>
                    <td>{item.p_partyName}</td>
                    <td>{item.q_qualityCode}</td>
                    <td className="flex flex-wrap gap-2">
                      {pChallan}
                    </td>
                    <td>{lotNo}</td>
                    <td>{item.m_masterName}</td>
                    <td className="cursor-pointer text-base" ><EditOutlined onClick={() => { navigate(`/stock-batch/${item.g_id}?page=${pageNo}`) }}/></td>
                  </tr>
                );
              })}
            </tbody>
          )}
        </table>
        <Pagination
          current={pageNo}
          total={dataView.total}
          pageSize={pageSize}
          pageSizeOptions={["20", "50", "100"]}
          onChange={handlePageChange}
          className={`text-right m-[30px] ${viewLoading ? 'hidden' : 'block'}`}
        />
      </div>
    </div>
  );
};

export default ViewStock;
