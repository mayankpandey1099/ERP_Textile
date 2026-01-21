import React from "react";
import { Layout } from "antd";
import { useSelector } from "react-redux";
import { type RootState } from "../../redux/store";

const Footer: React.FC = () => {
  const { Footer: AntFooter } = Layout;
  const {
    fullScreen,
  }: {
    fullScreen: boolean;
  } = useSelector((state: RootState) => state.jets);

  return (
    <>
      {!fullScreen && <AntFooter className="bg-gray-100"></AntFooter>}
    </>
  );
};

export default Footer;
