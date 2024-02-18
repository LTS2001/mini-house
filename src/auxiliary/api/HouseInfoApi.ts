import request from "@/auxiliary/request";
import {HouseRequest} from "@/auxiliary/entities/HouseInfoEntity";

const prefix = '/house/info';

export default class HouseInfoApi {
  /**
   * 添加房屋信息
   * @param houseReq 房屋信息
   */
  static addHouseInfo(houseReq: HouseRequest.IHouseReq) {
    return request({
      method: 'POST',
      url: prefix,
      data: houseReq,
    })
  }

  /**
   * 获取房屋信息
   */
  static getHouseInfo() {
    return request({
      method: 'GET',
      url: prefix,
      data: null,
    })
  }
}