/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/strict-boolean-expressions */
import { Button, Col, Modal, Row, Table } from 'antd';
import React, { useMemo } from 'react';
import { useAppSelector } from '../../redux/hooks';

interface PreviewModalProps {
    isModalOpen: boolean;
    handleCancel: () => void;
    handleDispatchSubmit: () => any;
}

const columns = [
    { title: "Sr.", dataIndex: "sr", key: "sr", width: 35, render: (_: any, __: any, index: number) => index + 1 },
    { title: "Quality", dataIndex: "quality", key: "quality", width: 200, render: (_: any, record: any) => record.quality?.qualityCode },
    { title: "HSN", dataIndex: "hsn", key: "hsn" },
    { title: "P.Chl No", dataIndex: "pchallan", key: "pchallan" , width: 80},
    { title: "Lot No", dataIndex: "lotNo", key: "lotNo", width: 80 },
    { title: "Greige(Mtr)", dataIndex: "actualMtr", key: "actualMtr", width: 95 },
    { title: "Pcs", dataIndex: "pcs", key: "pcs" , width: 50},
    { title: "Finish(Mtr)", dataIndex: "finishMtr", key: "finishMtr", width: 90 },
    { title: "Unit", dataIndex: "billingUnit", key: "billingUnit" , width: 60},
    { title: "Rate", dataIndex: "rate", key: "rate",width: 50 },
    { title: "Amount", dataIndex: "taxAmt", key: "taxAmt", width: 90 },
];

const subColumns = [
    { title: "Sr. No.", dataIndex: "cops", key: "cops", width: 40, render: (_: any, record: any) => record.indexVal ? record.indexVal : ""},
    { title: "Gry(Mtr)", dataIndex: "mtr", key: "mtr", render: (_: any, record: any) => record.isExtra ? '--' : record.mtr },
    { title: "Fin(Mtr)", dataIndex: "finishMtr", key: "finishMtr" },
];

const padTableData = (data: any[], length: number): any[] => {
    const paddedData = [...data];
    while (paddedData.length < length) {
        paddedData.push({
            finishMtr: '',
            mtr: '',
            wt: '',
            id: `blank-${paddedData.length}`, 
            isExtra: false,
        });
    }
    return paddedData;
};

const SummaryTable = ({ data, summary }: { data: any[]; summary: any }) => {
  const safeSummary = summary || { count: 0, totalMtr: 0, totalFinishMtr: 0, totalWt: 0 };

  return (
    <Table
      size="small"
      className="fixed-height-table"
      columns={subColumns}
      dataSource={data}
      pagination={false}
      sticky
      bordered
      summary={() =>
          <>
            <Table.Summary.Row>
              <Table.Summary.Cell className="border border-l-none border-r-none border-t-[#000]" index={0}>
                <strong>{safeSummary.count}</strong>
              </Table.Summary.Cell>
              <Table.Summary.Cell className="border border-l-none border-r-none border-t-[#000]" index={1}>
                <strong>{safeSummary.totalMtr.toFixed(2)}</strong>
              </Table.Summary.Cell>
              <Table.Summary.Cell className="border border-l-none border-r-none border-t-[#000]" index={2}>
                <strong>{safeSummary.totalFinishMtr.toFixed(2)}</strong>
              </Table.Summary.Cell>
            </Table.Summary.Row>
            <Table.Summary.Row>
              <Table.Summary.Cell index={1} colSpan={3} className="text-center">
                <strong>
                  SH_%:{" "}
                  {safeSummary.totalMtr
                    ? (((safeSummary.totalMtr - safeSummary.totalFinishMtr) / safeSummary.totalMtr) * 100).toFixed(3)
                    : "0.000"}
                </strong>
              </Table.Summary.Cell>
            </Table.Summary.Row>
          </>
      }
    />
  );
};


const PreviewModal: React.FC<PreviewModalProps> = ({ isModalOpen, handleCancel, handleDispatchSubmit }) => {
    const { previewData }: { previewData: any; } = useAppSelector((state: any) => state.dispatch);
    const discountPercentage = ((previewData?.newDispatch?.percentageDiscount || 0) * 1).toFixed(1);
    const summaryColumns = [
        { title: `Discount @${discountPercentage}%` , dataIndex: "discount", key: "discount" },
        { title: "Taxable Amount", dataIndex: "taxableAmount", key: "taxableAmount" },
        { title: "CGST: @2.5%", dataIndex: "cgst", key: "cgst" },
        { title: "SGST: @2.5%", dataIndex: "sgst", key: "sgst" },
        { title: "Net Amount", dataIndex: "netAmount", key: "netAmount" },
    ];

    const summaryData = [
      {
          key: "1",
          discount: previewData?.newDispatch?.discount ?? 0,
          taxableAmount: previewData?.newDispatch?.taxAmt ? previewData.newDispatch.taxAmt.toFixed(2) : 0,
          cgst: previewData?.newDispatch?.CGST ? previewData.newDispatch.CGST.toFixed(2) : 0,
          sgst: previewData?.newDispatch?.SGST ? previewData.newDispatch.SGST.toFixed(2) : 0,
          netAmount: previewData?.newDispatch?.netAmt ?? "0.00",
      },
    ];

    const MAX_ROWS_PER_TABLE = 30;

    const prepareBatchTables = (previewData: any) => {
      const allTables = [];

      previewData?.batchWithGrList?.forEach((batch: any) => {
        const batchData = [...(batch?.batchDataDetailsForDispatch || [])]
          .sort((a, b) => {
            if (a.sequenceId === b.sequenceId) {
              return a.id - b.id;
            }
            return a.sequenceId - b.sequenceId;
          })
          .map((item, index) => ({ ...item, indexVal: index + 1 }));

        for (let i = 0; i < batchData.length; i += MAX_ROWS_PER_TABLE) {
          allTables.push({
            lotNo: batch.lotNo,
            pchallanRef: batch.pchallanRef,
            data: padTableData(
              batchData.slice(i, i + MAX_ROWS_PER_TABLE),
              MAX_ROWS_PER_TABLE,
            ),
          });
        }

        if (batchData.length === 0) {
          allTables.push({
            lotNo: batch.lotNo,
            pchallanRef: batch.pchallanRef,
            data: padTableData([], MAX_ROWS_PER_TABLE),
          });
        }
      });

      while (allTables.length < 4) {
        allTables.push({
          lotNo: "",
          pchallanRef: "",
          data: padTableData([], MAX_ROWS_PER_TABLE),
        });
      }
      return allTables;
    };

    const batchData = useMemo(
      () => prepareBatchTables(previewData),
      [previewData],
    );

    const lotSummaries = useMemo(() => {
      const summaryMap = new Map();
    
      batchData.forEach((table) => {
        const lotNo = table.lotNo;
        if (!summaryMap.has(lotNo)) {
          summaryMap.set(lotNo, { totalFinishMtr: 0, totalMtr: 0, totalWt: 0, count: 0 });
        }
    
        const currentSummary = summaryMap.get(lotNo);
        table.data.forEach((row) => {
          currentSummary.totalFinishMtr += row.finishMtr || 0;
          currentSummary.totalMtr += row.mtr || 0;
          currentSummary.totalWt += row.wt || 0;
          if (row.finishMtr !== 0 && row.finishMtr !== "") {
            currentSummary.count += 1;
          }
        });
    
        summaryMap.set(lotNo, currentSummary);
      });
    
      return summaryMap;
    }, [batchData]);    

    const lastTableForLotNo = useMemo(() => {
      const lastIndexes = new Map();
      batchData.forEach((table, index) => {
        if (table.lotNo) { 
          lastIndexes.set(table.lotNo, index);
        }
      });
      return lastIndexes;
    }, [batchData]);
    
    return (
      <Modal
        title="Dispatch Preview"
        open={isModalOpen}
        closable={false}
        onCancel={handleCancel}
        width={1000}
        maskClosable={false}
        footer={[
          <Button
            key="back"
            size="large"
            onClick={() => {
              handleCancel();
            }}
          >
            Back
          </Button>,
          <Button
            key="submit"
            size="large"
            type="primary"
            onClick={handleDispatchSubmit}
          >
            Submit
          </Button>,
        ]}
      >
        <div className="p-3 rounded-lg mb-3 border border-[rgb(143,143,143)]">
          <Row gutter={{ xs: 6, sm: 12, md: 12, lg: 12 }}>
            {/* <Col xs={24} sm={8} md={8} lg={8}>
              <div className="flex items-start mb-1">
                <label className="mb-0 font-semibold mr-1 text-nowrap">
                  INVOICE:
                </label>
                <p className="mt-0">8989</p>   
              </div>
            </Col> */}
            {/* <Col xs={24} sm={8} md={8} lg={8}>
              <div className="flex items-start mb-1">
                <label className="mb-0 font-semibold mr-1 text-nowrap">
                  DATE:
                </label>
                <p className="mt-0">28/10/2024</p>
              </div>
            </Col> */}
            {/* <Col xs={24} sm={8} md={8} lg={8}></Col> */}
            <Col xs={24} sm={8} md={8} lg={8}>
              <div className="flex items-start mb-1">
                <label className="mb-0 font-semibold mr-1 text-nowrap">
                  Party:
                </label>
                <p className="mt-0">
                  {previewData?.newDispatch?.party?.partyName}
                </p>
              </div>
            </Col>
            <Col xs={24} sm={8} md={8} lg={8}>
              <div className="flex items-start mb-1">
                <label className="mb-0 font-semibold mr-1 text-nowrap">
                  GSTIN:
                </label>
                <p className="mt-0">{previewData?.newDispatch?.party?.gstin}</p>
              </div>
            </Col>
            <Col xs={24} sm={8} md={8} lg={8}>
              <div className="flex items-start mb-1">
                <label className="mb-0 font-semibold mr-1 text-nowrap">
                  PHONE NO:
                </label>
                <p className="mt-0">
                  {previewData?.newDispatch?.party?.contactNo}
                </p>
              </div>
            </Col>
            <Col xs={24} sm={8} md={8} lg={12}>
              <div className="flex items-start mb-1">
                <label className="mb-0 font-semibold mr-1 text-nowrap">
                  ADDRESS:
                </label>
                <p className="mt-0">{`${previewData?.newDispatch?.party?.partyAddress[0].addressLine1}, 
                                ${previewData?.newDispatch?.party?.partyAddress[0].addressLine2}, 
                                ${previewData?.newDispatch?.party?.partyAddress[0].city}, 
                                ${previewData?.newDispatch?.party?.partyAddress[0].state},
                                ${previewData?.newDispatch?.party?.partyAddress[0].pinCode}
                                `}</p>
              </div>
            </Col>
            <Col xs={24} sm={8} md={8} lg={12}>
              <div className="flex items-start mb-1">
                <label className="mb-0 font-semibold mr-1 text-nowrap">
                  SHIP ADDR:
                </label>
                <p className="mt-0">{`${previewData?.newDispatch?.party?.partyAddress[0].addressLine1}, 
                                ${previewData?.newDispatch?.party?.partyAddress[0].addressLine2}, 
                                ${previewData?.newDispatch?.party?.partyAddress[0].city}, 
                                ${previewData?.newDispatch?.party?.partyAddress[0].state},
                                ${previewData?.newDispatch?.party?.partyAddress[0].pinCode}
                                `}</p>
              </div>
            </Col>
          </Row>
        </div>

        <div className="mb-3 border-[#8f8f8f] border rounded-lg overflow-hidden">
          <Table
            columns={columns}
            dataSource={previewData?.newDispatch?.dispatchDataList}
            pagination={false}
            bordered
            size="small"
            sticky
            className="max-h-[300px] overflow-auto"
          />
        </div>

        <div className="border-[#8f8f8f] border rounded-lg overflow-hidden p-3 mb-3">
          <div>
            <Table
              columns={summaryColumns}
              dataSource={summaryData}
              pagination={false}
              bordered
              size="small"
            />
          </div>
          <div className="mb-1 pt-2">
            <p>REMARK: {previewData?.newDispatch?.remark}</p>
          </div>
        </div>

        <Row gutter={{ xs: 6, sm: 12, md: 12, lg: 12 }}>
          {batchData.map((table, index) => {
            const isLastTableForLot =
              lastTableForLotNo.get(table.lotNo) === index;
            const lotSummary = lotSummaries.get(table.lotNo) || {
              totalFinishMtr: 0,
              totalMtr: 0,
              totalWt: 0,
              count: 0,
            };

            return (
              <Col sm={6} key={index}>
                <div className="border-[#8f8f8f] border rounded-lg overflow-hidden h-full">
                  <p className="text-center border-b-[#8f8f8f] border p-1">
                    {table.lotNo && table.pchallanRef
                      ? `Lot No: ${table.lotNo} - ${table.pchallanRef}`
                      : "Lot No : \u00A0"}
                  </p>
                  <SummaryTable
                    data={table.data}
                    summary={isLastTableForLot ? lotSummary : null}
                  />
                </div>
              </Col>
            );
          })}
        </Row>
      </Modal>
    );
};

export default PreviewModal;