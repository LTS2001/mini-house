import { getTenantsByLandlordIdApi } from '@/api';
import { TOKEN } from '@/constants';
import {
  authStore,
  chatStore,
  houseStore,
  repairStore,
  socketStore,
  userStore,
} from '@/stores';
import { eventCenter } from '@tarojs/runtime';
import { removeStorageSync } from '@tarojs/taro';

/**
 * 通过房东id获取自己租客信息
 */
export const getTenantsByLandlordId = async () => {
  const tenantList: any = await getTenantsByLandlordIdApi();
  userStore.setReleaseTenant(tenantList);
};

/**
 * 房东退出登录
 */
export const landlordLogout = () => {
  const { setLoginState, setToken } = authStore;
  const { clearUser, clearReleaseTenant } = userStore;
  const { clearLandlordHouseList } = houseStore;
  const { websocketInstance, clearWebsocketInstance } = socketStore;
  const { clearCurrentChatSession, clearChatSessionList } = chatStore;
  const { clearLandlordReportList } = repairStore;

  setLoginState(false);
  setToken('');
  removeStorageSync(TOKEN);
  clearUser();
  clearLandlordHouseList();
  // 断开 websocket
  websocketInstance?.close();
  // 清除 websocket 实例
  clearWebsocketInstance();
  // 取消所有事件的订阅
  eventCenter.off();
  clearCurrentChatSession();
  clearChatSessionList();
  // 清除房屋维修
  clearLandlordReportList();
  clearReleaseTenant();
};
