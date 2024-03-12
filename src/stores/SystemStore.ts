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

  /**
   * 没有navbar的可视区域高度
   */
  notNavbarContainerHeight: string = `calc(100vh - 50px)`;

  /**
   * 有navbar的可视区域高度
   */
  haveNavbarContainerHeight: string = `calc(100vh - ${ this.navbarHeight }px - 50px)`;

  /**
   * 没有tabbar的可视区域高度
   */
  notTabbarContainerHeight: string = `calc(100vh - ${ this.navbarHeight }px)`;
}

const systemStore = new SystemStore();
export default systemStore;