import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import "./index.css"
import "./assets/styles/main.css";
import "./assets/styles/responsive.css";

import ProtectedRoutes from "./components/ProtectedRoutes";
import SignInPage from "./pages/SignIn";
import StockIn from "./features/stockbatch/StockInward/StockIn";
import FinishMeterPage from "./pages/FinishMeter";
import UserPage from "./pages/User";
import MasterPage from "./pages/Master";
import Error404 from "./pages/Error404";
import ReportPage from "./pages/Report";
import EditStock from "./features/stockbatch/Edit/EditStock";
import MachineSequencePage from "./pages/MachineSequence";
import GroupPage from "./pages/Group";
import LedgerPage from "./pages/Ledger";
import GeneralLedgerPage from "./pages/GeneralLedger";
import SalesDashboardPage from "./pages/Dashboard/sales";
import JetSeqDashboardPage from "./pages/Dashboard/jetSeq";
import BoilerDashboardPage from "./pages/Dashboard/boiler";
import PaymentDashboardPage from "./pages/Dashboard/payment";
import AddPaymentPage from "./pages/Payment/add";
import CreditNotePaymentPage from "./pages/Payment/creditNote";
import DebitNotePaymentPage from "./pages/Payment/debitNote";
import InvoicePaymentPage from "./pages/Payment/invoice";
import AddStockbatchPage from "./pages/Stockbatch/add";
import ViewStockbatchPage from "./pages/Stockbatch/view";
import PrintJobCardPage from "./pages/Stockbatch/printJobCard";
import ViewLotReturnPage from "./pages/LotReturn/view";
import GenerateLotReturnPage from "./pages/LotReturn/generateChallan";
import DispatchAddPage from "./pages/Dispatch/add";
import DispatchInvoicePage from "./pages/Dispatch/invoice";
import DispatchSignPage from "./pages/Dispatch/sign";
import DispatchViewPage from "./pages/Dispatch/view";
import AddQualityPage from "./pages/Quality/add";
import AddQualityCategoryPage from "./pages/Quality/add_category";
import ViewQualityPage from "./pages/Quality/view";
import EditQuailty from "./features/quality/EditQuality";
import AddPartyPage from "./pages/Party/add";
import ViewPartyPage from "./pages/Party/view";
import EditParty from "./features/party/EditParty";
import AddCreditNotePage from "./pages/creditNotePage/add";
import ViewCreditNotePage from "./pages/creditNotePage/view";
import ViewDebitNotePage from "./pages/creditNotePage/debitNote";
import ExpenseAccountPage from "./pages/Account/Expenses";
import DepartmentAccountPage from "./pages/Account/Department";
import BankEntryAccountPage from "./pages/Account/BankEntry";
import EmployeeAddPage from "./pages/Employee/add";
import EmployeeViewPage from "./pages/Employee/view";
import InvoicePayment from "./features/paymentReceived/InvoicePayment";
import AdvanceReceived from "./features/paymentReceived/AdvanceReceived";

const App: React.FC = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SignInPage />} />
          <Route path="/404-not-found" element={<Error404 />} />
          <Route element={<ProtectedRoutes />}>
            <Route path="/dashboard/sales" element={<SalesDashboardPage />} />
            <Route path="/dashboard/boiler" element={<BoilerDashboardPage />} />
            <Route path="/dashboard/jet-sequence" element={<JetSeqDashboardPage />} />
            <Route path="/dashboard/payment" element={<PaymentDashboardPage />} />
            <Route path="/stock-batch/add" element={<AddStockbatchPage />} />
            <Route path="/stock-batch/view" element={<ViewStockbatchPage />} />
            <Route path="/stock-batch/job-card" element={<PrintJobCardPage />} />
            <Route path="/quality/add" element={<AddQualityPage />} />
            <Route path="/quality/view" element={<ViewQualityPage />} />
            <Route path="/quality/quality-category" element={<AddQualityCategoryPage />} />
            <Route path="/quality/edit-quality/:id" element={<EditQuailty />} />
            <Route path="/party/add" element={<AddPartyPage />} />
            <Route path="/party/view" element={<ViewPartyPage />} />
            <Route path="/party/edit-party/:id" element={<EditParty />} />
            <Route path="/stock-batch/:id" element={<EditStock />} />
            <Route path="/finish-meter" element={<FinishMeterPage />} />
            <Route path="/payment/add" element={<AddPaymentPage />} />
            <Route path="/payment/invoice" element={<InvoicePaymentPage />} />
            <Route path="/payment/credit-note" element={<CreditNotePaymentPage />} />
            <Route path="/payment/debit-note" element={<DebitNotePaymentPage />} />
            <Route path="/dispatch/add" element={<DispatchAddPage />} />
            <Route path="/dispatch/view" element={<DispatchViewPage />} />
            <Route path="/dispatch/invoice" element={<DispatchInvoicePage />} />
            <Route path="/dispatch/sign" element={<DispatchSignPage />} />
            <Route path="/employee/add" element={<EmployeeAddPage />} />
            <Route path="/employee/view" element={<EmployeeViewPage />} />
            <Route path="/stock-in" element={<StockIn />} />
            <Route path="/user" element={<UserPage />} />
            <Route path="/master" element={<MasterPage />} />
            <Route path="/lot-return/view" element={<ViewLotReturnPage />} />
            <Route path="/lot-return/challan" element={<GenerateLotReturnPage />} />
            <Route path="/report" element={<ReportPage />} />
            <Route path="/machine" element={<MachineSequencePage />} />
            <Route path="/credit-note/add" element={<AddCreditNotePage />} />
            <Route path="/credit-note/view" element={<ViewCreditNotePage />} />
            <Route path="/credit-note/debit-note" element={<ViewDebitNotePage />} />
            <Route path="/group" element={<GroupPage />} />
            <Route path="/ledger" element={<LedgerPage />} />
            <Route path="/generalLedger" element={<GeneralLedgerPage />} />
            <Route path="/account/expense" element={<ExpenseAccountPage />} />
            <Route path="/account/department" element={<DepartmentAccountPage />} />
            <Route path="/account/bank-entry" element={<BankEntryAccountPage />} />
            <Route path="/sales-payment" element={<InvoicePayment />} />
            <Route path="/sales-payment/advance" element={<AdvanceReceived />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
