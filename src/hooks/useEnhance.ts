import { removeStorageSync } from '@tarojs/taro';
import AuthConstant from '@/constant/AuthConstant';
import authStore from '@/stores/AuthStore';
import userStore from '@/stores/UserStore';
import houseStore from '@/stores/HouseStore';
import leaseStore from '@/stores/LeaseStore';

export default function useEnhance() {
  const {setLoginState, setToken} = authStore;
  const {clearUser} = userStore;
  const {clearAllHouseInfo} = houseStore;
  const {clearLeaseHouse} = leaseStore;
  /**
   * 房东退出登录
   */
  const landlordLogout = () => {
    setLoginState(false);
    setToken('');
    removeStorageSync(AuthConstant.TOKEN);
    clearUser();
    clearAllHouseInfo();
  };

  /**
   * 租客退出登录
   */
  const tenantLogout = () => {
    setLoginState(false);
    setToken('');
    removeStorageSync(AuthConstant.TOKEN);
    clearUser();
    clearLeaseHouse();
  };

  return {
    landlordLogout,
    tenantLogout,
  };
}