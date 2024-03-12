import BusinessConstant from '@/constant/BusinessConstant';
import request from '@/request';

const PREFIX = BusinessConstant.ROOT_SERVER + '/report';

export default class HouseReportApi {
  /**
   * 添加维修记录
   * @param data
   */
  static addReport(data: { reason: string, houseId: number, landlordId: number, image?: string, video?: string }) {
    return request({
      method: 'POST',
      url: `${ PREFIX }`,
      data,
    });
  }
}