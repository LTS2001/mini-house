import MapApi from '@/auxiliary/api/MapApi';
import locationStore from '@/stores/LocationStore';
import { showToast } from '@tarojs/taro';

export default class MapBusiness {
  static async getLocationName(latitude: number, longitude: number) {
    try {
      const {setLongitude, setLatitude, setTitle, setAddress, setCategory} = locationStore;
      const res: any = await MapApi.getLocationName(latitude, longitude);
      if (res.result?.pois instanceof Array) {
        const {address, category, title, location} = res.result.pois[0];
        address && setAddress(address);
        category && setCategory(category);
        title && setTitle(title);
        location?.lat && setLatitude(location.lat);
        location?.lng && setLongitude(location.lng);
      }
    } catch (e) {
      showToast({
        title: '获取位置失败！',
        icon: 'error'
      });
    }
  }
}