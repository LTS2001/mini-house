import { HouseToStatusMap, SERVER_API_ROOT } from '@/constants';
import request from '@/request';

const PREFIX = SERVER_API_ROOT + '/house';
/**
 * 删除房屋
 * @param id 房屋id
 */
export const delHouseApi = (id: number) => {
  return request({
    method: 'PUT',
    url: `${PREFIX}/admin`,
    data: { id, status: HouseToStatusMap.delete },
  });
};

/**
 * 获取房屋信息
 */
export const getHouseApi = () => {
  return request({
    method: 'GET',
    url: PREFIX,
  });
};
