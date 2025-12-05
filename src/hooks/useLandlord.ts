import HouseLeaseBusiness from '@/business/HouseLeaseBusiness';
import LandlordBusiness from '@/business/LandlordBusiness';
import leaseStore from '@/stores/lease';
import userStore from '@/stores/user';

export default function useLandlord() {
  const { setReleaseTenant } = userStore;
  const { setPendingLeaseList } = leaseStore;

  /**
   * 获取待处理的租赁申请
   */
  const getPendingLease = async () => {
    const pendingLeaseList: any =
      await HouseLeaseBusiness.getTenantLeasePendingTodoByLandlordId();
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
    getPendingLease,
    getTenantsByLandlordId,
  };
}
