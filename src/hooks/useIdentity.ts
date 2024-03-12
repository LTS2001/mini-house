import authenticateStore from '@/stores/AuthStore';
import AuthConstant from '@/constant/AuthConstant';
import LandlordBusiness from '@/business/LandlordBusiness';
import TenantBusiness from '@/business/TenantBussiness';
import ImageConstant from '@/constant/ImageConstant';

export default function useIdentity() {
  const identity = authenticateStore.identity;

  /**
   * 获取用户信息
   */
  const getUserInfo = async () => {
    if (identity === AuthConstant.LANDLORD) { // 房东端
      return await LandlordBusiness.getLandlord();
    } else if (identity === AuthConstant.TENANT) { // 租客端
      return await TenantBusiness.getTenant();
    }
  };

  /**
   * 上传用户头像url
   */
  const uploadUserHeadImgUrl = () => {
    if (identity === AuthConstant.LANDLORD) {
      return ImageConstant.UPLOAD_LANDLORD_HEAD_IMG;
    } else if (identity === AuthConstant.TENANT) {
      return ImageConstant.UPLOAD_TENANT_HEAD_IMG;
    }
  };

  /**
   * 更新用户
   */
  const updateUser = async (data: { name?: string, remark?: string }) => {
    if (identity === AuthConstant.LANDLORD) { // 房东端
      return await LandlordBusiness.updateUserLandlord(data);
    } else if (identity === AuthConstant.TENANT) { // 租客端
      return await TenantBusiness.updateTenant(data);
    }
  };

  return {
    getUserInfo,
    uploadUserHeadImgUrl: uploadUserHeadImgUrl(),
    updateUser,
  };
}