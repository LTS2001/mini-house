/// <reference types="@tarojs/taro" />

declare module '*.png';
declare module '*.gif';
declare module '*.jpg';
declare module '*.jpeg';
declare module '*.svg';
declare module '*.css';
declare module '*.less';
declare module '*.scss';
declare module '*.sass';
declare module '*.styl';

declare namespace NodeJS {
  interface ProcessEnv {
    TARO_ENV:
      | 'weapp'
      | 'swan'
      | 'alipay'
      | 'h5'
      | 'rn'
      | 'tt'
      | 'quickapp'
      | 'qq'
      | 'jd';
  }
}

declare module '@/types/global' {
  type TLocalIcon =
    | 'chat-icon-unselect'
    | 'chat-icon'
    | 'home-icon-unselect'
    | 'home-icon'
    | 'market-icon-unselect'
    | 'market-icon'
    | 'user-icon-unselect'
    | 'user-icon'
    | 'password-icon'
    | 'phone-icon'
    | 'arrow-right'
    | 'setting'
    | 'maintenance'
    | 'lease'
    | 'complaint'
    | 'switch-identity'
    | 'repair-report'
    | 'rental-history'
    | 'collect';

  type TLocalImage = 'landlord' | 'logo' | 'male' | 'tenant' | 'empty';
}
