import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import '@ant-design/v5-patch-for-react-19';
import { ConfigProvider, App as AntdApp } from "antd";

import App from "./App";
import { store } from "./redux/store";
// eslint-disable-next-line @typescript-eslint/non-nullable-type-assertion-style
const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(
  <Provider store={store}>
    <ToastContainer />
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: 'rgb(44,165,141)',
          colorPrimaryBg: '#1d49911a',
        },
        components: {
          Button: {
            colorPrimary: 'rgb(44,165,141)',
            colorTextSecondary: '#fff',
            paddingBlock: 8,
          },
        },
      }}
    >
    <AntdApp>
      <App />
    </AntdApp>
    </ConfigProvider>
  </Provider>
);
