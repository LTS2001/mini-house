import { TOKEN } from '@/constants';
import {
  authStore,
  chatStore,
  leaseStore,
  repairStore,
  socketStore,
  userStore,
} from '@/stores';
import { eventCenter } from '@tarojs/runtime';
import { removeStorageSync } from '@tarojs/taro';

/**
 * 租客退出登录
 */
export const tenantLogout = () => {
  const { setLoginState, setToken } = authStore;
  const { clearUser } = userStore;
  const { websocketInstance, clearWebsocketInstance } = socketStore;
  const { clearCurrentChatSession, clearChatSessionList } = chatStore;
  const { clearLeaseHouse } = leaseStore;
  const { clearTenantReportList } = repairStore;

  setLoginState(false);
  setToken('');
  removeStorageSync(TOKEN);
  clearUser();
  clearLeaseHouse();
  // 断开 websocket
  websocketInstance?.close();
  // 清除 websocket 实例
  clearWebsocketInstance();
  // 取消所有事件的订阅
  eventCenter.off();
  clearCurrentChatSession();
  clearChatSessionList();
  // 清除房屋维修记录
  clearTenantReportList();
};
