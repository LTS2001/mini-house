import { configure, makeAutoObservable } from 'mobx';
import Taro from '@tarojs/taro';

configure({
  enforceActions: 'always',
});

class SystemStore {
  constructor() {
    makeAutoObservable(this, {}, {autoBind: true});
  }

  /**
   * 小程序顶部导航栏高度
   */
  navbarHeight: number = (Taro.getSystemInfoSync().statusBarHeight || 0) + 44;
}

const systemStore = new SystemStore();
export default systemStore;