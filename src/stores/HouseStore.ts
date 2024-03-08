import { configure, makeAutoObservable } from 'mobx';
import { HouseInfoEntity } from '@/auxiliary/entities/HouseInfoEntity';

configure({
  enforceActions: 'always',
});

class HouseStore {
  constructor() {
    makeAutoObservable(this, {}, {autoBind: true});
  }

  /**
   * 当前房屋的信息
   */
  currentHouses: any = null;

  /**
   * 房屋总数
   */
  houseNumberTotal: number = 0;

  /**
   * 当前房东的全部房屋
   */
  allHouseInfo: any = null;

  /**
   * 设置当前编辑的房屋信息
   * @param houses 房屋信息
   */
  setEditorCurHouses = (houses: HouseInfoEntity.IResultHouseInfos) => {
    this.currentHouses = houses;
  };

  /**
   * 清除当前编辑的房屋信息
   */
  clearEditorCurHouses = () => {
    this.currentHouses = null;
  };

  /**
   * 设置当前用户房屋总数
   * @param num 房屋总数
   */
  setHouseNumberTotal(num: number) {
    this.houseNumberTotal = num;
  }

  /**
   * 设置该房东全部房屋
   * @param housesList
   */
  setAllHouseInfo(housesList: Array<HouseInfoEntity.IResultHouseInfos>) {
    this.allHouseInfo = housesList;
    this.houseNumberTotal = housesList?.length;
  }

  /**
   * 清除该房东的全部房屋信息
   */
  clearAllHouseInfo() {
    this.allHouseInfo = null;
    this.houseNumberTotal = 0;
  }
}

const houseStore = new HouseStore();

export default houseStore;