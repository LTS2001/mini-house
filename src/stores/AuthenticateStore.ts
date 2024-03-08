import { configure, makeAutoObservable } from 'mobx';
import { getStorageSync, removeStorageSync, setStorageSync } from '@tarojs/taro';
import Authentication from '@/auxiliary/constant/Authentication';

configure({
  enforceActions: 'always',
});

class AuthenticateStore {
  constructor() {
    makeAutoObservable(this, {}, {autoBind: true});
  }

  /**
   * 登录态token
   */
  token: string = getStorageSync(Authentication.Token);

  /**
   * 标志是否处于登录
   */
  isLogin: boolean = !!this.token;

  /**
   * 当前身份
   */
  identity: string = getStorageSync(Authentication.IDENTITY_KEY);

  /**
   * 设置token值
   */
  setToken(token: string) {
    this.token = token;
  }

  /**
   * 设置登录态
   * @param isLogin 是否处于登录状态
   * @param totken token令牌
   */
  setLoginState(isLogin: boolean, token?: string) {
    if (!isLogin) removeStorageSync(Authentication.Token);
    else if (isLogin && token) {
      setStorageSync(Authentication.Token, token);
      this.token = token;
    }
    this.isLogin = isLogin;
  }

  /**
   * 设置当前身份
   */
  setIdentityState(identity: typeof Authentication.LANDLORD | typeof Authentication.TENANT) {
    setStorageSync(Authentication.IDENTITY_KEY, identity);
    this.identity = identity;
  }
}

const authenticateStore = new AuthenticateStore();
export default authenticateStore;