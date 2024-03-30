import HouseLeaseBusiness from '@/business/HouseLeaseBusiness';
import leaseStore from '@/stores/LeaseStore';
import LandlordBusiness from '@/business/LandlordBusiness';
import userStore from '@/stores/UserStore';
import { removeStorageSync } from '@tarojs/taro';
import AuthConstant from '@/constant/AuthConstant';
import authStore from '@/stores/AuthStore';
import houseStore from '@/stores/HouseStore';

export default function useLandlord() {
  const {setLoginState, setToken} = authStore;
  const {clearUser} = userStore;
  const {clearLandlordHouseList} = houseStore;
  const {setPendingLeaseList} = leaseStore;
  const {setReleaseTenant} = userStore;

  /**
   * 房东退出登录
   */
  const landlordLogout = () => {
    setLoginState(false);
    setToken('');
    removeStorageSync(AuthConstant.TOKEN);
    clearUser();
    clearLandlordHouseList();
  };

  /**
   * 获取待处理的租赁申请
   */
  const getPendingLease = async () => {
    const pendingLeaseList: any = await HouseLeaseBusiness.getTenantLeasePendingTodoByLandlordId();
    setPendingLeaseList(pendingLeaseList);
  };

  /**
   * 通过房东id获取自己租客信息
   */
  const getTenantsByLandlordId = async () => {
    const tenantList: any = await LandlordBusiness.getTenantsByLandlordId();
    setReleaseTenant(tenantList);
  };


  return {
    landlordLogout,
    getPendingLease,
    getTenantsByLandlordId
  };
}