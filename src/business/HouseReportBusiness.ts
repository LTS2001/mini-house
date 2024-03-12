import HouseReportApi from '@/api/HouseReportApi';

export default class HouseReportBusiness {
  /**
   * 添加维修记录
   * @param data
   */
  static addReport(data: { reason: string, houseId: number, landlordId: number, image?: string, video?: string }) {
    return HouseReportApi.addReport(data);
  }
}