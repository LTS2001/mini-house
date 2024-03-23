import authenticateStore from '@/stores/AuthStore';
import AuthConstant from '@/constant/AuthConstant';
import LandlordBusiness from '@/business/LandlordBusiness';
import TenantBusiness from '@/business/TenantBussiness';
import ImageConstant from '@/constant/ImageConstant';
import userStore from '@/stores/UserStore';

export default function useIdentity() {
  const identity = authenticateStore.identity;
  const {setUser} = userStore;
  /**
   * 用户登录
   * @param phone 手机
   * @param password 密码
   */
  const userLogin = async (phone: string, password: string) => {
    if (identity === AuthConstant.LANDLORD) {
      await LandlordBusiness.landlordLogin(phone, password);
    } else if (identity === AuthConstant.TENANT) {
      await TenantBusiness.tenantLogin(phone, password);
    }
  };

  /**
   * 获取用户信息
   */
  const getUserInfo = async () => {
    if (identity === AuthConstant.LANDLORD) { // 房东端
      const user: any = await LandlordBusiness.getLandlord();
      user && setUser(user);
    } else if (identity === AuthConstant.TENANT) { // 租客端
      const user: any = await TenantBusiness.getTenant();
      user && setUser(user);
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
    userLogin,
  };
}