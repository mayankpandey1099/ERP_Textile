// Login
export const LOGIN_API = "/v1/auth/local/signin"
export const LOGOUT_API = "/v1/auth/local/signOut"
// Boiler
export const BOILER_ENERGY = "/boiler/list/ByDate"
export const GET_YEARLY_DATA = "/dispatch/monthly"
export const GET_DAILY_DATA = "/dispatch/daily"
export const GET_TOTAL_MASTER_DATA = "/dispatch/monthly/summery"
// Party
export const PARTY_ADD = "/party/add"
export const PARTY_ADD_BY_NAME = "/party/partyName/all"
export const PARTY_DETAILS_BY_ID = "/party/partyDetailsById"
export const PARTY_EDIT_DATA = "/party/update"
export const PARTY_VIEW = "/party/page"
export const PARTY_ADDRESS = "/party/address"
// Quality Category
export const QUALITY_CATEGORY = "/quality/qualityCategory"
export const QUALITY_CATEGORY_BY_NAME = "/quality/qualityCategory"
export const QUALITY_BY_PARTY_ID = "/quality/qualityByPartyId"
// Quality
export const QUALITY = "/quality"
export const QUALITY_CODE_NAME = "quality/quality"
export const QUALITY_VIEW = "/quality/page"
export const QUALITY_EDIT_DATA = "/quality/update"
// Master 
export const MASTER_NAME = "/user/master/all"
// Greige
export const GREIGE_INWARD_DIVIDE = "/greige-inward"
export const GREIGE_INWARD_PRINT = "/greige-inward/save"
export const GREIGE_INWARD_VERIFY = "/greige-inward/pchallan/vfy"
export const GREIGE_INWARD_LOT_NUMBER = "/greige-inward/lotNo"
export const GREIGE_INWARD_LOT_NUMBER_FINISH_METER = "/greige-inward/finishmtr/lotNo"
export const GREIGE_INWARD_FINISH_METER = "/greige-inward/finishmtr"
export const GREIGE_INWARD_BILL_GENERATE = "/greige-inward/billGenerated"
export const GREIGE_INWARD_VIEW = "/greige-inward/page"
export const GREIGE_INWARD_PRINT_JOB_CARD = "/greige-inward/jobCard"
export const GREIGE_INWARD_EDIT_DATA = "/greige-inward/testing"
export const GREIGE_INWARD_PUT_DATA = "/greige-inward/stock"
// Dispatch
export const DISPATCH_GET_DATA = "/dispatch/getRecord"
export const DISPATCH_POST_DATA = "/dispatch"
export const DISPATCH_INVOICE_DATA = "/dispatch/invoicePdf"
export const DISPATCH_PAGINATION_SIGN_DATA = "/dispatch/sign/page"
export const DISPATCH_PAGINATION_VIEW_DATA = "/dispatch/page"
export const DISPATCH_SIGN = "/dispatch/sign"
export const DISPATCH_GET_DATA_DELETE_VERIFY = "/dispatch/otp/verify"
export const DISPATCH_GENERATE_OTP = "/dispatch/generate/otp"
export const DISPATCH_GENERATE_OTP_TRUE = "/dispatch/delete"
export const DISPATCH_MANUAL = "/dispatch/manual"
export const CREDIT_NOTE = "/credit-note"
export const CREDIT_NOTE_VIEW = "/credit-note/page"
export const CREDIT_NOTE_LIST = "/credit-note/list"
// INVOCIE CATEGORY
export const INVOICE_CATEGORY = "/invoice-category"
// EMPLOYEE
export const EMPLOYEE_UPLOAD_DATA = "/attendance/upload";
export const EMPLOYEE_DEPARTMENT = "/department/all";
export const EMPLOYEE_DESIGNATION = "/department/designationByDepartmentId";
export const EMPLOYEE_SUBDEPARTMENT = "/department/SubDepartmentByDepartmentId";
export const EMPLOYEE= "/employee";
export const EMPLOYEE_VIEW = "/employee/page"
// Payment 
export const GET_PAYMENT_DATA = "/payment/verify"
export const POST_PAYMENT_DATA = "/payment/verify"
export const POST_VIEW_PAYMENT_DATA = "/payment/page"
// User
export const GET_EMPLOTEE_DATA= "/employee/byEmpId"
export const GET_PERMISSION_NAME= "/user/permissionName"
export const GET_PERMISSION= "/user/userPermission"
export const GET_USER= "/user"
// Master
export const POST_MASTER_DATA= "user/addMaster"
// Return Lot
export const LOT_RETURN_DATA= "/return-lot/lot"
export const POST_LOT_RETURN_DATA= "/return-lot"
export const LOT_RETURN_VIEW= "/return-lot/page"
export const LOT_RETURN_PRINT = "/return-lot/challan"
// Report
export const SALES_DATA= "/report/sales"
export const INWARD_DATA= "/report/inward/stock"
export const LEGURE_DATA= "/report/pending/bill"
export const LEGURE_SUMMARY_DATA= "/report/pending/bill/summary"
export const GST_REQ_DATA= "/report/gst/reg/summary";
export const PENDING_DATA= "/report/pending/stock"
// Jet
export const JET_SEQUENCE_DATA= "/process/machine/list"
export const UPDATE_JET_SEQUENCE_DATA= "/process/preference"
export const DEL_REQUEST_DATA= "/process/del"
export const CREATE_SHADE_DATA= "/process/shadeno"
export const LABNOS_LIST_API= "/laboratory/all/labno"
export const SHADENOS_API= "/laboratory/shadeno"
// PLN
export const REQUEST_LOT_NO= "/process/request/lot"
export const REQUEST_POST_DATA= "/process/request"
// GROUP
export const GROUP = "/groups";
// LEDGER
export const LEDGER = "/ledger";
// transactions
export const TRANSACTION = "/transaction";
// bank-entries
export const BANK_ENTRIES = "/bank-entries";
// add bank account
export const ADD_BANK = "/bank-acc";
// expense
export const EXPENSE = "/expenses";
// department 
export const DEPARTMENT = "/department";
