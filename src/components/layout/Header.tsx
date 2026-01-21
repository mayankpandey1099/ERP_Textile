import React, { useEffect, useState } from "react";

import { Button, Breadcrumb } from "antd";

import { LogoutOutlined, MenuOutlined, MenuUnfoldOutlined } from "@ant-design/icons";

import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getLogout } from "../../features/auth/slice";

interface HeaderProps {
  onPress: () => void;
  name: any;
  collapsed: any;
}

const Header: React.FC<HeaderProps> = ({
  name,
  onPress,
  collapsed
}: HeaderProps) => {
  const [clear, setClear] = useState(false);
  const [userId, setUserId] = useState(0);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (clear) {
      navigate("/");
    }
  }, [clear]);
  useEffect(() => {
    const accessToken = localStorage.getItem("auth-token");
    if (accessToken != null) {
      const tokenPayload: any = JSON.parse(atob(accessToken.split(".")[1]));
      setUserId(+tokenPayload.id);
    } else {
      localStorage.clear();
      navigate("/");
    }
  }, [dispatch]);
  return (
    <header className="bg-white top-0 shadow-md min-h-[64px] w-full flex justify-between items-center fixed z-10">
      <div className="flex items-center gap-4 pl-2">
        <Button
          type="link"
          className="sidebar-toggler block border-[#d9d9d9] w-auto p-2"
          onClick={onPress}
        >
          {collapsed ? <MenuUnfoldOutlined /> : <MenuOutlined />}
        </Button>
        <h3 className="text-xl font-bold text-primary">GDM</h3>
        <Breadcrumb className="ml-8"
            items={name.map((item: any) => ({
              title: <span className="capitalize">{item}</span>,
            }))}
          />
      </div>
      <div
        className="btn-sign-in cursor-pointer pr-2"
        onClick={() => {
          localStorage.clear();
          setClear(true);
          dispatch(getLogout(userId) as any);
        }}
      >
        <LogoutOutlined />
      </div>
    </header>
  ); 
};

export default Header;