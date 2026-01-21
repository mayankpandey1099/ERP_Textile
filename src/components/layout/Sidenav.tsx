import React from "react";
import { Menu } from "antd";
import { NavLink } from "react-router-dom";
import {
  MdDashboard,
  MdGroup,
  MdCheckCircle,
  MdInventory,
  MdSpeed,
  MdLocalShipping,
  MdWorkOutline,
  MdPayment,
  MdPerson,
  MdAssignmentReturn,
  MdBarChart,
  MdBusinessCenter,
  MdTrendingUp,
  MdLocalFireDepartment,
  MdLinearScale,
  MdReceiptLong,
  MdAccountBalance,
  MdRemoveCircleOutline,
  MdAttachMoney,
  MdBusiness,
  MdAdd,
  MdRequestQuote,
  MdMoneyOff,
  MdNoteAdd,
  MdVisibility,
  MdAssignment,
  MdEditDocument,
} from "react-icons/md";
import { CgSmartHomeBoiler } from "react-icons/cg";
import { jwtDecode } from "jwt-decode";
import { LOGIN_USER_TOKEN_LOCALSTORAGE_KEY } from "../../constants/constants";
interface User {
  userName: string;
  permissions: any;
}

const Sidenav: React.FC<{ isCollapsed: boolean; toggleSidebar: () => void }> = () => {
  const token = localStorage.getItem(LOGIN_USER_TOKEN_LOCALSTORAGE_KEY);
  // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
  const decoded: User & any = token && jwtDecode(token);
  const isAdmin: boolean = decoded?.userName === "admin";

  const menuItem = [
    ...(isAdmin
      ? [
        {
          key: "1",
          label: "DashBoard",
          children: [
            { key: "2", label: <NavLink to="/dashboard/sales">Sales</NavLink>, icon: <MdTrendingUp /> },
            { key: "3", label: <NavLink to="/dashboard/boiler">Boiler</NavLink>, icon: <MdLocalFireDepartment /> },
            { key: "4", label: <NavLink to="/dashboard/jet-sequence">Jet Sequence</NavLink>, icon: <MdLinearScale /> },
            { key: "5", label: <NavLink to="/dashboard/payment">Payment</NavLink>, icon: <MdPayment /> },
          ],
          icon: <MdDashboard />,
        },
      ]
      : []),
    {
      key: "6",
      label: 'Party',
      icon: <MdGroup />,
      children: [
        { key: "7", label: (<NavLink to="/party/add" className="menu-item">Add</NavLink>), icon: <MdAdd /> },
        { key: "8", label: (<NavLink to="/party/view" className="menu-item">View</NavLink>), icon: <MdVisibility /> },
      ]
    },
    {
      key: "9",
      label: 'Quality',
      icon: <MdCheckCircle />,
      children: [
        { key: "10", label: (<NavLink to="/quality/add" className="menu-item">Add</NavLink>), icon: <MdAdd /> },
        { key: "11", label: (<NavLink to="/quality/quality-category" className="menu-item">Quality Category</NavLink>), icon: <MdAdd /> },
        { key: "12", label: (<NavLink to="/quality/view" className="menu-item">View</NavLink>), icon: <MdVisibility /> },
      ]
    },
    {
      key: "13",
      label: 'Stock Batch',
      children: [
        { key: "14", label: <NavLink to="/stock-batch/add">Add</NavLink>, icon: <MdAdd /> },
        { key: "15", label: <NavLink to="/stock-batch/view">View</NavLink>, icon: <MdVisibility /> },
        { key: "16", label: <NavLink to="/stock-batch/job-card">Print Job Card</NavLink>, icon: <MdAssignment /> },
      ],
      icon: <MdInventory />
    },
    {
      key: "17",
      label: (
        <NavLink to="/finish-meter" className="menu-item">
          Finish Meter
        </NavLink>
      ),
      icon: <MdSpeed />,
    },
    {
      key: "18",
      label: 'Dispatch',
      icon: <MdLocalShipping />,
      children: [
        { key: "19", label: (<NavLink to="/dispatch/add" className="menu-item">Add</NavLink>), icon: <MdAdd /> },
        { key: "20", label: (<NavLink to="/dispatch/view" className="menu-item">View</NavLink>), icon: <MdVisibility /> },
        { key: "21", label: (<NavLink to="/dispatch/sign" className="menu-item">Sign</NavLink>), icon: <MdEditDocument /> },
        { key: "22", label: (<NavLink to="/dispatch/invoice" className="menu-item">Invoice</NavLink>), icon: <MdReceiptLong /> }
      ]
    },
    {
      key: "23",
      label: 'Employee',
      icon: <MdWorkOutline />,
      children: [
        { key: "24", label: (<NavLink to="/employee/add" className="menu-item">Add</NavLink>), icon: <MdAdd /> },
        { key: "25", label: (<NavLink to="/employee/view" className="menu-item">View</NavLink>), icon: <MdVisibility /> },
      ]
    },
    {
      key: "26",
      label: 'Payment',
      children: [
        { key: "27", label: (<NavLink to="/payment/add" className="menu-item">Add</NavLink>), icon: <MdAdd /> },
        { key: "28", label: (<NavLink to="/payment/credit-note" className="menu-item">Credit Note</NavLink>), icon: <MdNoteAdd /> },
        { key: "29", label: (<NavLink to="/payment/debit-note" className="menu-item">Debit Note</NavLink>), icon: <MdMoneyOff /> },
        { key: "30", label: (<NavLink to="/payment/invoice" className="menu-item">Invoice</NavLink>), icon: <MdRequestQuote /> },
      ],
      icon: <MdPayment />
    },
    {
      key: "Sales Payment",
      label: "Sales Payment",
      children: [
        { key: "sales-payment", label: (<NavLink to="/sales-payment" className="menu-item">Payment</NavLink>), icon: <MdMoneyOff /> },
        { key: "Advance Payment Sales", label: (<NavLink to="/sales-payment/advance" className="menu-item"> Advance Payment</NavLink>), icon: <MdMoneyOff /> },
      ],
      icon: <MdPayment />
    },
    {
      key: "31",
      label: (
        <NavLink to="/master" className="menu-item">
          Master
        </NavLink>
      ),
      icon: <MdBusinessCenter />,
    },
    {
      key: "32",
      label: (
        <NavLink to="/user" className="menu-item">
          User
        </NavLink>
      ),
      icon: <MdPerson />,
    },
    {
      key: "33",
      label: 'Lot-Return',
      children: [
        { key: "34", label: (<NavLink to="/lot-return/view" className="menu-item">View</NavLink>), icon: <MdVisibility /> },
        { key: "35", label: (<NavLink to="/lot-return/challan" className="menu-item">Generate Challan</NavLink>), icon: <MdReceiptLong /> },
      ],
      icon: <MdAssignmentReturn />,
    },
    {
      key: "36",
      label: (
        <NavLink to="/group" className="menu-item">Group</NavLink>
      ),
      icon: <CgSmartHomeBoiler />
    },
    {
      key: "37",
      label: (
        <NavLink to="/report" className="menu-item">Report</NavLink>
      ),
      icon: <MdBarChart />
    },
    {
      key: "38",
      label: (
        <NavLink to="/machine" className="menu-item">Machine</NavLink>
      ),
      icon: <CgSmartHomeBoiler />
    },
    {
      key: "39",
      label: 'Credit Note',
      children: [
        { key: "40", label: (<NavLink to="/credit-note/add" className="menu-item">Add</NavLink>), icon: <MdAdd /> },
        { key: "41", label: (<NavLink to="/credit-note/view" className="menu-item">Credit Note</NavLink>), icon: <MdVisibility /> },
        { key: "42", label: (<NavLink to="/credit-note/debit-note" className="menu-item">Debit Note</NavLink>), icon: <MdRemoveCircleOutline /> },
      ],
      icon: <CgSmartHomeBoiler />
    },
    {
      key: "43",
      label: (
        <NavLink to="/ledger" className="menu-item">Ledger</NavLink>
      ),
      icon: <CgSmartHomeBoiler />
    },
    {
      key: "44",
      label: (
        <NavLink to="/generalLedger" className="menu-item">General Ledger </NavLink>
      ),
      icon: <CgSmartHomeBoiler />
    },
    {
      key: "45",
      label: 'Account',
      icon: <MdAccountBalance />,
      children: [
        { key: "46", label: (<NavLink to="/account/expense" className="menu-item">Expense</NavLink>), icon: <MdAttachMoney /> },
        { key: "47", label: (<NavLink to="/account/bank-entry" className="menu-item">Bank Entry</NavLink>), icon: <MdAccountBalance /> },
        { key: "48", label: (<NavLink to="/account/department" className="menu-item">Department</NavLink>), icon: <MdBusiness /> }
      ]
    },
  ]

  return (
    <>
      <Menu mode="inline" items={menuItem} />
    </>
  );
};

export default Sidenav;
