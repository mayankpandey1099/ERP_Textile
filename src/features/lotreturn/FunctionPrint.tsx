import React from "react";
import { useAppSelector } from "../../redux/hooks";
import { Col, Row } from "antd";
import logo from '../../assets/images/glory_logo.png'
import { indianStates } from "../party/PartyAddress";
interface DataTableProps {
  data: any;
  startIndex: number;
  endIndex: number;
}
const DataTable: React.FC<DataTableProps> = ({
  data,
  startIndex,
  endIndex,
}) => {
  // Calculate the number of rows to ensure each table displays up to 12 rows
  const numberOfRows = endIndex - startIndex;
  const emptyRows = numberOfRows - data.length;

  const totalValue = data
  .reduce((total: number, item: any) => 
    total + (item.quality?.billingUnit === "weight" ? Number(item.wt) : Number(item.mtr)), 
  0).toFixed(3);

  return (
    <table className="print-lot-table">
      <thead>
        <tr>
          <th>Sr</th>
          <th>Challan</th>
          <th>
            {data.length > 0 && data[0].quality?.billingUnit === "weight"
              ? "Weight"
              : "Meter"}
          </th>
        </tr>
      </thead>
      <tbody>
        {data.map((item: any, index: number) => (
          <tr key={index}>
            <td>{startIndex + index + 1}</td>
            <td>{item.pChallan ?? ""}</td>
            <td>
              {item.quality?.billingUnit === "weight" ? item.wt : item.mtr}
            </td>
          </tr>
        ))}
        {Array.from({ length: emptyRows }).map((_, index) => (
          <tr key={`empty-${index}`}>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
          </tr>
        ))}
        <tr>
          <td>&nbsp;</td>
          <td><b>Total</b></td>
          <td><b>{totalValue}</b></td>
        </tr>
      </tbody>
    </table>
  );
};

const FunctionPrint = React.forwardRef(function CustomComponent(
  props: any,
  ref: any
) {
  const { postData } = useAppSelector((state: any) => state.lotReturn);

  const getDataSlice = (startIndex: any, endIndex: any): any => {
    const slice: any =
      postData?.returnBatchDataList?.slice(startIndex, endIndex) ?? [];
    return slice;
  };

  const firstTwoChars =  parseInt(postData?.diffGstin?.substring(0, 2), 10)
  const stateName = Object.keys(indianStates).find(
    (key) => indianStates[key] === firstTwoChars
  );



  return (
    <div ref={ref}>
      <div className="text-center text-[12px] leading-none">
        GOODS RETURN CHALLAN
      </div>
      <div className="print-lot-slip" key={`printslip`}>
        <style type="text/css" media="print">
          {`
                @page {
                    size: A4;
                    margin: 2mm;
                }
                @media print {
                    .print-lot-slip {
                        width: 210mm;
                        padding: 2mm; 
                    }
                }
            `}
        </style>
        <style>
          {`
           
            @media print {
                .print-lot-table {
                    border-collapse: collapse;
                    width: 100%;
                }
                  .print-lot-table th{
                    background-color: #f2f2f2;
                  }
                .print-lot-table, .print-lot-table th, .print-lot-table td {
                    text-align: left;
                    padding: 5px;
                }
                    .print-lot-table th, .print-lot-table td {
                    border-right: 1px solid #ddd;
                    border-bottom: 1px solid #ddd;
                }
                    .print-lot-table tr:last-child  {
                    border-bottom: none;
                }
                     .print-lot-table th:last-child, .print-lot-table td:last-child {
                    border-right: none;
                }
                .delivery-address .title {
                    font-weight: bold;
                    margin-bottom: 5px;
                }
                `}
        </style>

        <div id={`lot-return-challan`}>
          <div
            className="border border-color1" //color1: rgb(143, 143, 143)
          >
            <div>
              <div className="p-2 flex items-center border border-color1">
                <div className="max-w-[70%] w-full">
                  <div className="text-center text-[24px] mb-2 leading-none text-[#0069b9]">
                    <b> GLORY DYEING MILL PVT. LTD.</b>
                  </div>
                  <div className="text-center text-base mb-2 leading-none">
                    A-31, G.E.T.P, (Kala Ghoda), Palsana, Surat 394315
                  </div>
                  <div className="text-center text-base mb-2 leading-none">
                    GST No - 24ABOFA5531B1ZU
                  </div>
                </div>
                <div className="max-w-[30%] w-full text-end">
                  <img
                    src={logo}
                    alt="Logo"
                    height={50}
                    width={180}
                    className="text-end"
                  />
                </div>
              </div>

              <div className="m-2">
                <div className=" flex gap-2">
                  <div className="delivery-address max-w-[50%] w-full p-1 rounded-md border border-color1">
                    <div className="text-base">
                      <b>Party Name:</b> {postData?.party?.partyName}
                    </div>
                    <div className="text-base ">
                      <b className="text-nowrap mr-1">Party Address:</b>
                      <br />
                      <div className="ml-3">
                        {postData?.party?.partyAddress?.addressLine1} <br />
                        {postData?.party?.partyAddress?.city} -{" "}
                        {postData?.party?.partyAddress?.pinCode}
                      </div>
                    </div>
                    <div>
                      <div className="text-base">
                        <b>Mobile No: </b>
                        {postData?.party?.contactNo}
                      </div>
                      <div className="text-base">
                        <b>State: </b>
                        {postData?.party?.partyAddress?.state}
                      </div>
                      <div className="text-base">
                        <b>GST No: </b>
                        {postData?.party?.gstin}
                      </div>
                    </div>
                  </div>
                  {props.isPartyDiff === false ? (
                    <div className="delivery-address max-w-[50%] w-full p-1 rounded-md border border-color1">
                      <div className="text-base">
                        <b>&nbsp;</b>
                      </div>
                      <div className="text-base">
                        <b className="text-nowrap mr-1">Delivery Address:</b>
                        <div className="ml-3">
                          {postData?.party?.partyAddress?.addressLine1} <br />
                          {postData?.party?.partyAddress?.city} -{" "}
                          {postData?.party?.partyAddress?.pinCode}
                        </div>
                      </div>
                      <div>
                        <div className="text-base">
                          <b>Mobile No: </b>
                          {postData?.party?.contactNo}
                        </div>
                        <div className="text-base">
                          <b>State: </b>
                          {postData?.party?.partyAddress?.state}
                        </div>
                        <div className="text-base">
                          <b>GST No: </b>
                          {postData?.party?.gstin}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="delivery-address max-w-[50%] w-full p-1 rounded-md border border-color1">
                      <div className="text-base">
                          <b>Party Name:</b> {postData?.diffPartyName}
                      </div>
                      <div className="text-base ">
                      <b className="text-nowrap mr-1">Delivery Address:</b>
                      <br />
                      <div className="ml-3">
                        {postData?.shippingAddress}
                      </div>
                    </div>
                      <div>
                      <div className="text-base">
                        <b>Mobile No: </b>
                        {postData?.shipToMobile}
                      </div>
                      <div className="text-base">
                        <b>State: </b>
                        {stateName}
                      </div>
                      <div className="text-base">
                        <b>GST No: </b>
                        {postData.diffGstin}
                      </div>
                    </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-1 m-2 rounded-md border border-color1">
                <Row className="text-start">
                  <Col span={8}>
                    <div className="text-base">
                      <b>Quality: </b>
                      {postData?.quality?.qualityCode}
                    </div>
                    <div className="text-base">
                      <b>Lot No: </b>
                      {postData?.returnBatchDataList?.length > 0
                        ? (postData.returnBatchDataList[0]?.lotNo ?? "")
                        : ""}
                    </div>

                    <div className="text-base">
                      <b>Challan No: </b>
                      {postData?.challanNo}
                    </div>
                  </Col>
                  <Col span={8}>
                    <div className="text-base">
                      {/* eslint-disable-next-line @typescript-eslint/no-unsafe-argument */}
                      <b>Challan Date : </b>
                      {/* eslint-disable-next-line @typescript-eslint/no-unsafe-argument */}
                      {postData?.createdDate !== null &&
                      postData?.createdDate !== undefined
                        ? new Date(postData?.createdDate)
                            .toISOString()
                            .split("T")[0]
                            .split("-")
                            .reverse()
                            .join("/")
                        : ""}
                    </div>
                    <div className="text-base">
                      <b> P Challan No: </b>
                      {postData?.returnBatchDataList?.[0]?.pChallan ?? ""}
                    </div>
                    <div className="text-base">
                      <b>P Challan Date : </b>
                      {/* eslint-disable-next-line @typescript-eslint/no-unsafe-argument */}
                      {postData?.challanDate !== null &&
                      postData?.challanDate !== undefined
                        ? new Date(postData?.challanDate)
                            .toISOString()
                            .split("T")[0]
                            .split("-")
                            .reverse()
                            .join("/")
                        : ""}
                    </div>
                  </Col>
                  <Col span={8}>
                    <div className="text-base">
                      <b>Transport By: </b>
                      {postData?.deleryPerson}
                    </div>
                    <div className="text-base">
                      <b>LR/Vehical No: </b>
                      {postData?.vehicalNo}
                    </div>
                  </Col>
                </Row>
              </div>
            </div>

            <div className="m-2">
              <Row gutter={{ xs: 12, md: 12, lg: 12 }}>
                {[0, 12, 24, 36].map((start, index: number) => (
                  <Col key={index} span={6}>
                    <div
                      id={`lot-table-${index}`}
                      className="rounded-md overflow-hidden border border-colo1"
                    >
                      <DataTable
                        data={getDataSlice(start, start + 12)}
                        startIndex={start}
                        endIndex={start + 12}
                      />
                    </div>
                  </Col>
                ))}
              </Row>
            </div>

            <div className="border-t border-t-color1">
              <div className="p-1 m-2 rounded-md border border-color1">
                <Row>
                  <Col span={15}>
                    <div>
                      <b>Total Taka:</b> {postData?.returnBatchDataList?.length}
                      <br />
                      {postData?.quality?.billingUnit !== "weight" ? (
                        <>
                          <b>Total Meter:</b>{" "}
                          {postData?.returnBatchDataList?.reduce(
                            (total: any, obj: any) => total + Number(obj.mtr),
                            0,
                          )}
                        </>
                      ) : (
                        <>
                          <b>Total Weight:</b>{" "}
                          {parseFloat(
                            postData?.returnBatchDataList
                              ?.reduce(
                                (totalWt: number, obj: any) =>
                                  totalWt + Number(obj.wt),
                                0,
                              )
                              .toFixed(3),
                          )}
                        </>
                      )}
                    </div>
                    <div className="mt-10">Prepared & Checked By</div>
                  </Col>
                  <Col span={9} className=" text-center">
                    <div className="flex flex-col justify-between h-full">
                      <div>GLORY DYEING MILLS PVT. LTD.</div>
                      <div>Authorised Signatory</div>
                    </div>
                  </Col>
                </Row>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

FunctionPrint.displayName = "FunctionPrint";

export default FunctionPrint;
