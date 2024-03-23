import TenantBusiness from '@/business/TenantBussiness';
import leaseStore from '@/stores/LeaseStore';
import { removeStorageSync } from '@tarojs/taro';
import AuthConstant from '@/constant/AuthConstant';
import authStore from '@/stores/AuthStore';
import userStore from '@/stores/UserStore';

export default function useTenant() {
  const {setLoginState, setToken} = authStore;
  const {clearLeaseHouse, setLeaseHouse} = leaseStore;
  const {clearUser} = userStore;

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

  /**
   * 获取租客租赁的房屋
   */
  const getTenantLeaseHouse = async () => {
    const res: any = await TenantBusiness.getTenantLeaseHouse();
    setLeaseHouse(res);
  };

  return {
    tenantLogout,
    getTenantLeaseHouse,
  };
}