import React from "react";
import { useAppSelector } from "../../../redux/hooks";
import "./StockIn.css";
import dayjs from "dayjs";

const FunctionalComponentToPrint = React.forwardRef(
  function CustomComponent(props: any, ref: any) {
    const { dataPrint } = useAppSelector((state: any) => state.stock);

    return (
      <div ref={ref}>
        {dataPrint.length > 0 && dataPrint?.map((batch: any, i: number) => {
          const batchDataList1 = Array(24)
            .fill(0)
            .map((_, index) => {
              if (index < batch?.batchDataList.slice(0, 24).length) {
                return batch?.batchDataList.slice(0, 24)[index];
              } else {
                return {
                  id: "",
                  lotNo: "",
                  mtr: "",
                  pChallan: "",
                  takaNo: "",
                  wt: "",
                };
              }
            });

          const batchDataList2 = Array(24)
            .fill(0)
            .map((_, index) => {
              if (index < batch?.batchDataList.slice(24, 48).length) {
                return batch?.batchDataList.slice(24, 48)[index];
              } else {
                return {
                  id: "",
                  lotNo: "",
                  mtr: "",
                  pChallan: "",
                  takaNo: "",
                  wt: "",
                };
              }
            });

      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
          const totalMeter1 = batchDataList1?.reduce((acc: number, obj: any) => {
     // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            const MeterToAdd = parseFloat(obj.mtr);
            return isNaN(MeterToAdd) ? acc : acc + MeterToAdd;
          }, 0)?.toFixed(2) as any;
          
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
          const totalWeight1 = batchDataList1?.reduce((acc: number, obj: any) => {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            const MeterToAdd = parseFloat(obj.wt);
            return isNaN(MeterToAdd) ? acc : acc + MeterToAdd;
          }, 0)?.toFixed(2) as any;

      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
          const totalMeter2 = batchDataList2?.reduce((acc: number, obj: any) => {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            const MeterToAdd = parseFloat(obj.mtr);
            return isNaN(MeterToAdd) ? acc : acc + MeterToAdd;
          }, 0)?.toFixed(2) as any;
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
          const totalWeight2 = batchDataList2?.reduce((acc: number, obj: any) => {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            const MeterToAdd = parseFloat(obj.wt);
            return isNaN(MeterToAdd) ? acc : acc + MeterToAdd;
          }, 0)?.toFixed(2) as any;

          return (
            <div className="print-slip mt-7 p-2" key={`printslip${i}`}>
              <style type="text/css" media="print">
                {`
                @page { 
                  size: 265mm 380mm; 
                  margin: 2px;
                }
                table tr:nth-child(even) { 
                  background-color: ${props.headercolor}; 
                }
                .print-slip { 
                  padding: 2px;
                  page-break-after: always;
                }
                header, footer, nav, #header, #footer {
                  display: none !important;
                }
               `}
              </style>
              <div id={`print-jobCard${i}`} className="w-full" >
                <div className="flex justify-center items-center text-3xl p-2 border border-solid border-black ml-1 mr-1">
                  <b>JOB CARD</b>
                </div>
                <div className="flex font-bold border border-solid border-black ml-1 mr-1 text-2xl">
                  <div className="w-1/2 pr-2 pl-2">
                    <div className="flex mb-2">
                      <label className="w-40 text-gray-800 flex-shrink-0">Party:</label>
                      <span className="text-red-600 truncate">{batch.partyName}</span>
                    </div>
                    <div className="flex mb-2">
                      <label className="w-40 text-gray-800">P Chl No:</label>
                      <span className="truncate">{batch.batchDataList[0].pChallan}</span>
                    </div>
                    <div className="flex mb-2">
                      <label className="w-40 text-gray-800">Grey Mtr:</label>
                      <span>{+totalMeter1 + +totalMeter2}</span>
                    </div>
                    <div className="flex mb-2">
                      <label className="w-40 text-gray-800">Lot No:</label>
                      <span className="text-red-600 truncate">{batch.batchDataList[0].lotNo}</span>
                    </div>
                    <div className="flex mb-2">
                      <label className="w-40 text-gray-800">Party Code:</label>
                      <span className="text-red-600 truncate">{batch.partyCode}</span>
                    </div>
                  </div>
                  <div className="w-1/2 pl-2">
                    <div className="flex mb-2">
                      <label className="w-36 text-gray-800">Master:</label>
                      <span className="text-red-600 truncate">{batch.mastername}</span>
                    </div>
                    <div className="flex mb-2">
                      <label className="w-36 text-gray-800">Date:</label>
                      <span>{dayjs(batch.challanDate).format("YYYY-MM-DD")}</span>
                    </div>
                    <div className="flex mb-2">
                      <label className="w-36 text-gray-800">Grey Wt:</label>
                      <span>{+totalWeight1 + +totalWeight2}</span>
                    </div>
                    <div className="flex mb-2">
                      <label className="w-36 text-gray-800">Quality:</label>
                      <span className="truncate">{batch.qualityCode}</span>
                    </div>
                    <div className="flex mb-2">
                      <label className="w-36 text-gray-800">Total Pcs:</label>
                      <span>{batch?.batchDataList?.length}</span>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between gap-2 pl-1 pr-1 mt-4 mb-4">
                  <div className="flex-1">
                    <table className="invoice-table-challan">
                      <thead>
                        <tr>
                          <th
                            scope="col"
                            className="pd-top-bottom-2 w-[10%]"
                          >
                            <b>Sr</b>
                          </th>
                          <th
                            scope="col"
                            className="pd-top-bottom-2 w-[25%]"
                          >
                            <b>G Mtr</b>
                          </th>
                          <th
                            scope="col"
                            className="pd-top-bottom-2 w-[25%]"
                          >
                            <b>G Wt</b>
                          </th>
                          <th
                            scope="col"
                            className="pd-top-bottom-2 w-auto"
                          >
                            <b>Finish Mtr</b>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {batchDataList1.map((gr: any, index: number) => (
                          <tr
                            className={`${index % 2 === 0
                              ? `bg-[${props?.headercolor[0]}] border-0`
                              : ""
                              } font-medium h-[30px]`}
                            key={`tablerows${index}`}
                          >
                            <td
                              className={`pd-top-bottom-1 w-[10%] ${gr?.isBillGenerate ? "bill-generated" : ""}`}
                            >
                              {index + 1}
                            </td>
                            <td
                              className={`pd-top-bottom-1 w-[25%] ${gr?.isBillGenerate ? "bill-generated" : ""}`}
                            >
                              {gr.mtr}
                            </td>
                            <td
                              className={`pd-top-bottom-1 w-[25%] ${gr?.isBillGenerate ? "bill-generated" : ""}`}
                            >
                              {gr.wt}
                            </td>
                            <td
                              className={`pd-top-bottom-1 w-auto ${gr?.isBillGenerate ? "bill-generated" : ""}`}
                            ></td>
                          </tr>
                        ))}
                        <tr
                          className={`${props?.headercolor[0] !== undefined && props?.headercolor[0] !== null
                            ? `bg-[${props?.headercolor[0]}]`
                            : ''
                            }`}
                        >
                          <td className="pd-top-bottom-1 w-[10%] pd-t-b-5">
                            <b>TTL</b>
                          </td>
                          <td className="pd-top-bottom-1 w-[20%] pd-t-b-5">
                            <b>{totalMeter1}</b>
                          </td>
                          <td className="pd-top-bottom-1 w-[20%] pd-t-b-5">
                            <b>{totalWeight1}</b>
                          </td>
                          <td className="pd-top-bottom-1 w-auto pd-t-b-5">
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="flex-1">
                    <table className="invoice-table-challan">
                      <thead>
                        <tr>
                          <th
                            scope="col"
                            className="pd-top-bottom-2 w-[10%]"
                          >
                            <b>Sr</b>
                          </th>
                          <th
                            scope="col"
                            className="pd-top-bottom-2 w-[20%]"
                          >
                            <b>G Mtr</b>
                          </th>
                          <th
                            scope="col"
                            className="pd-top-bottom-2 w-[20%]"
                          >
                            <b>G Wt</b>
                          </th>
                          <th
                            scope="col"
                            className="pd-top-bottom-2 w-auto"
                          >
                            <b>Finish Mtr</b>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {batchDataList2.map((gr: any, index: number) => (
                          <tr
                            className={`${index % 2 === 0 && props?.headercolor[0]
                                ? `bg-[${props?.headercolor[0]}]`
                                : ''
                              } font-medium h-[30px]`}
                            key={`tablerows${index}`}
                          >
                            <td
                              className={`pd-top-bottom-1 w-[10%] ${gr?.isBillGenerate === true ? 'bill-generated' : ''
                                }`}
                            >
                              {index + 25}
                            </td>
                            <td
                              className={`pd-top-bottom-1 w-[20%] ${gr?.isBillGenerate === true ? 'bill-generated' : ''}`}
                            >
                              {gr.mtr}
                            </td>
                            <td
                              className={`pd-top-bottom-1 w-[20%] ${gr?.isBillGenerate === true ? 'bill-generated' : ''}`}
                            >
                              {gr.wt}
                            </td>

                            <td
                              className={`pd-top-bottom-1 w-auto ${gr?.isBillGenerate === true ? 'bill-generated' : ''}`}
                            >
                              {" "}
                            </td>
                          </tr>
                        ))}

                        <tr
                          className={`${props?.headercolor[0] !== undefined && props?.headercolor[0] !== null ? `bg-[${props?.headercolor[0]}]` : ''}`}
                        >
                          <td className="pd-top-bottom-1 w-[10%] pd-t-b-5">
                            <b>TTL</b>
                          </td>
                          <td className="pd-top-bottom-1 w-[20%] pd-t-b-5">
                            <b>{totalMeter2}</b>
                          </td>
                          <td className="pd-top-bottom-1 w-[20%] pd-t-b-5">
                            <b>{totalWeight2}</b>
                          </td>
                          <td className="pd-top-bottom-1 w-auto pd-t-b-5">
                            <b></b>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }
);

FunctionalComponentToPrint.displayName = "FunctionalComponentToPrint";

export default FunctionalComponentToPrint;
