import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Layout, Drawer, ConfigProvider } from "antd";
import Sidenav from "./Sidenav";
import Header from "./Header";
import { useSelector } from "react-redux";
import { type RootState } from "../../redux/store";

const { Content, Sider } = Layout;

const Main: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [visible, setVisible] = useState<boolean>(false);
  const [collapsed, setCollapsed] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(window.innerWidth < 1024); 

  const currentTheme = 'light';
  const {
    fullScreen,
  }: {
    fullScreen: boolean;
  } = useSelector((state: RootState) => state.jets);


  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const lightTheme = {
    colorPrimary: "#2ca58d",
    colorPrimaryText: "#2ca58d",
    colorPrimaryBg: "#e6f4f1",
    primaryBtnBorder: "#2ca58d",
    primaryBtnText: "#fff",
  };
  const darkTheme = {
    colorPrimary: "#41C9E2",
    colorPrimaryText: "#F7EEDD",
    colorBgBlur: "black",
  };
  const openDrawer = (): void => {
    setVisible(!visible);
  };

  let { pathname } = useLocation();
  const items: any = pathname
    .split("/")
    .filter(Boolean)
    .map((segment) =>
      segment
        .replace("-", " ")
        .replace(/\b\w/g, (char) => char.toUpperCase())
    );

  const toggleSidebar = (): void => setCollapsed(!collapsed);

  return (
    <ConfigProvider
      theme={{
        token: {
          ...(currentTheme === "light" ? lightTheme : darkTheme),
          colorPrimary: "rgb(44,165,141)",
          colorTextSecondary: "#091f3c",
          colorPrimaryBg: "#1d49911a",
        },
        components: {
          Button: {
            colorPrimary: "rgb(44,165,141)",
            colorTextSecondary: "#fff",
            paddingBlock: 8,
          },
          Menu: {
            itemBg: "transparent",
            subMenuItemBg: "transparent",
            controlItemBgActive: "#1d49911a",
            itemActiveBg: "#1d49911a",
            itemSelectedBg: "#1d49911a",
            horizontalItemSelectedBg: "transparent",
            itemSelectedColor: "rgb(44,165,141)",
            itemHoverBg: "#1d49911a",
            itemHoverColor: "rgb(44,165,141)",
          },
        },
      }}
    >
      <div className="relative min-h-screen">
        <Header
          onPress={isMobile ? openDrawer : toggleSidebar}
          name={items}
          collapsed={isMobile ? false: collapsed}
        />
        <Layout className="flex flex-row flex-1 pt-16">
          {!fullScreen && isMobile && (
            <Drawer
              title={false}
              closable={false}
              onClose={() => setVisible(false)}
              open={visible}
              width={250}
              className="drawer-sidebar"
            >
              <Sidenav isCollapsed={false} toggleSidebar={toggleSidebar} />
            </Drawer>
          )}
          {!fullScreen && !isMobile && (
            <Sider
              collapsible
              collapsed={collapsed}
              onCollapse={toggleSidebar}
              collapsedWidth={80}
              width={250}
              theme="light"
              trigger={null}
              className={`sider-primary h-[calc(100vh-4rem)] fixed left-0 transition-all duration-300 bg-white overflow-y-auto`}
            >
              <Sidenav isCollapsed={collapsed} toggleSidebar={toggleSidebar} />
            </Sider>
          )}
          
          <Layout
            className={`flex-1 transition-all duration-200 relative z-0 ${
              !fullScreen && !isMobile ? (collapsed ? 'ml-20' : 'ml-[250px]') : 'ml-0'
            }`}
          >
            <Content 
              className="content-ant min-h-[calc(100vh-4rem)] bg-gray-100 overflow-y-auto"
            >
              {children}
            </Content>
          </Layout>
        </Layout>
      </div>
    </ConfigProvider>
  );
};


export default Main;
