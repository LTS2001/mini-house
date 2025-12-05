import { useDidShow } from '@tarojs/taro';
import { observer } from 'mobx-react-lite';
import { useEffect } from 'react';
import './app.less';
import { getUserInfo } from './business';
import SystemConfigBusiness from './business/SystemConfigBusiness';
import useChat from './hooks/useChat';
import useSocket from './hooks/useSocket';
import chatStore from './stores/chat';
import systemStore from './stores/system';

function App(props) {
  const { useConnectWebSocket, getWebSocketMessage } = useSocket();
  const { useInitChatSessionList } = useChat();
  const { senderId } = chatStore;

  // 连接 websocket
  useConnectWebSocket();
  // 初始化租客/房东的会话列表
  useInitChatSessionList();

  // 获取系统配置
  const initSystemConfig = async () => {
    const systemConfig = await SystemConfigBusiness.getSystemConfig();
    systemStore.setSystemConfig(systemConfig);
  };

  useDidShow(() => {
    initSystemConfig();
    getUserInfo();
    getWebSocketMessage();
  });

  useEffect(() => {
    getWebSocketMessage();
  }, [senderId]);

  return props.children;
}

export default observer(App);
