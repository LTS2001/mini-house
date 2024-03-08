import authenticateStore from '@/stores/AuthenticateStore';
import Authentication from '@/auxiliary/constant/Authentication';
import UserLandlordBusiness from '@/auxiliary/business/UserLandlordBusiness';
import UserTenantBusiness from '@/auxiliary/business/UserTenantBussiness';
import ImgUrl from '@/auxiliary/constant/ImgUrl';

export default function useIdentity() {
  const identity = authenticateStore.identity;

  /**
   * 获取用户信息
   */
  const getUserInfo = async () => {
    if (identity === Authentication.LANDLORD) { // 房东端
      return await UserLandlordBusiness.getUserLandlord();
    } else if (identity === Authentication.TENANT) { // 租客端
      return await UserTenantBusiness.getUserTenant();
    }
  };

  /**
   * 获取用户头像url
   */
  const getUserHeadImgUrl = () => {
    if (identity === Authentication.LANDLORD) {
      return ImgUrl.LANDLORD_HEAD_IMG_URL;
    } else if (identity === Authentication.TENANT) {
      return ImgUrl.TENANT_HEAD_IMG_URL;
    }
  };

  /**
   * 更新用户
   */
  const updateUser = async (data: { name?: string, remark?: string }) => {
    if (identity === Authentication.LANDLORD) { // 房东端
      return await UserLandlordBusiness.updateUserLandlord(data);
    } else if (identity === Authentication.TENANT) { // 租客端
      return await UserTenantBusiness.updateUserTenant(data);
    }
  };

  return {
    getUserInfo,
    userImgUrl: getUserHeadImgUrl(),
    updateUser,
  }
    ;
}