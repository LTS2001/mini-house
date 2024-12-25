import { useEffect } from "react";
import { useDidShow, useDidHide } from "@tarojs/taro";
// 全局样式
import "./app.less";
import SystemConfigBusiness from "./business/SystemConfigBusiness";
import systemStore from "./stores/SystemStore";

function App(props) {
  // 可以使用所有的 React Hooks
  useEffect(() => {
    // 获取系统配置
    const initSystemConfig = async () => {
      const systemConfig = await SystemConfigBusiness.getSystemConfig();
      systemStore.setSystemConfig(systemConfig);
    };
    initSystemConfig();
  }, []);

  // 对应 onShow
  useDidShow(() => {});

  // 对应 onHide
  useDidHide(() => {});

  return props.children;
}

export default App;
