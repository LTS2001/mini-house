import { SERVER_API_ROOT } from '@/constants';
import { LandlordEntity } from '@/entities/LandlordEntity';
import request from '@/request';
const PREFIX = SERVER_API_ROOT + '/landlord';
/**
 * 通过房东id获取租客信息
 */
export const getTenantsByLandlordIdApi = () => {
  return request({
    method: 'GET',
    url: `${PREFIX}/tenant`,
  });
};

/**
 * 登录
 * @param phone 手机号
 * @param password 密码
 */
export const landlordLoginApi = (phone: string, password: string) => {
  return request({
    method: 'POST',
    url: `${PREFIX}/login`,
    data: {
      phone,
      password,
    },
  });
};

/**
 * 获取房东信息
 */
export const getLandlordApi = () => {
  return request({
    method: 'GET',
    url: `${PREFIX}`,
  });
};

/**
 * 更新房东信息
 * @param data 需要更新的数据
 */
export const updateLandlordApi = (
  data:
    | { name?: string; remark?: string }
    | LandlordEntity.ILandlordVerification
) => {
  return request({
    method: 'PUT',
    url: `${PREFIX}`,
    data,
  });
};
