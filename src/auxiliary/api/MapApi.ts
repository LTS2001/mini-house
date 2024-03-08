import { request } from '@tarojs/taro';
import MapConstant from '@/auxiliary/constant/MapConstant';

const ROOT = MapConstant.ROOT_SERVER;

export default class MapApi {
  /**
   * 获取地址名称
   * @param latitude 纬度
   * @param longitude 经度
   */
  static getLocationName(latitude: number, longitude: number) {
    return request({
      method: 'GET',
      url: `${ ROOT }${ MapConstant.REVERSE_ADDRESS_RESOLUTION }/?location=${ latitude },${ longitude }&key=${ MapConstant.KEY }&get_poi=1`,
      data: null,
    });
  }
}