import { removeStorageSync } from '@tarojs/taro';
import Authentication from '@/auxiliary/constant/Authentication';
import authenticateStore from '@/stores/AuthenticateStore';
import userStore from '@/stores/UserStore';
import houseStore from '@/stores/HouseStore';

export default function useEnhance() {
  const {setLoginState, setToken} = authenticateStore;
  const {clearUser} = userStore;
  const {clearAllHouseInfo} = houseStore;
  /**
   * 房东退出登录
   */
  const landlordLogout = () => {
    setLoginState(false);
    setToken('');
    removeStorageSync(Authentication.Token);
    clearUser();
    clearAllHouseInfo();
  };

  /**
   * 租客退出登录
   */
  const tenantLogout = () => {
    setLoginState(false);
    setToken('');
    removeStorageSync(Authentication.Token);
    clearUser();
  };

  return {
    landlordLogout,
    tenantLogout,
  };
}