import { combineReducers } from '@reduxjs/toolkit';
import { authReducer } from '../features/auth/slice';
import { dashboardReducer } from '../features/dashboard/slice';
import { partyReducer } from '../features/party/slice';
import { qualityCategoryReducer } from '../features/qualityCategory/slice';
import { qualityReducer } from '../features/quality/slice';
import { stockReducer } from '../features/stockbatch/slice';
import { finishMtrReducer } from '../features/finishMeter/slice';
import { dispatchReducer } from '../features/dispatch/slice';
import { employeeReducer } from '../features/employee/slice';
import { userReducer } from '../features/user/slice';
import { masterReducer } from '../features/master/slice';
import { lotReturnReducer } from '../features/lotreturn/slice';
import { reportReducer } from '../features/report/slice';
import jetReducer from '../features/jetSequence/slice'
import { paymentReducer } from '../features/payment/slice';
import { generalInvoiceReducer } from '../features/generalInvoice/slice';
import { creditNoteReducer } from '../features/CreditNote/slice';
import { groupReducer } from '../features/groups/slice';
import { ledgerReducer } from '../features/ledger/slice';
import { generalLedgerReducer } from '../features/generalLedger/slice';
import { ledgerDisplayReducer } from '../features/ledgerDisplay/slice';
import { accountReducer } from '../features/accounts/slice';
import { salesPaymentReducer } from '../features/paymentReceived/slice';

const rootReducer = combineReducers({
  auth: authReducer,
  dashboard: dashboardReducer,
  party: partyReducer,
  quality: qualityReducer,
  qualityCategory: qualityCategoryReducer,
  stock: stockReducer,
  finishMtr: finishMtrReducer,
  dispatch: dispatchReducer,
  employee: employeeReducer,
  user: userReducer,
  master: masterReducer,
  lotReturn: lotReturnReducer,
  report: reportReducer,
  jets: jetReducer,
  payment: paymentReducer,
  generalInvoice: generalInvoiceReducer,
  creditNote: creditNoteReducer,
  group: groupReducer,
  ledger: ledgerReducer,
  generalLedger: generalLedgerReducer,
  ledgerDisplay: ledgerDisplayReducer,
  account: accountReducer,
  salesPayment: salesPaymentReducer
});

export default rootReducer;
