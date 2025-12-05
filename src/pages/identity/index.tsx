import { landlordLogout, tenantLogout } from '@/business';
import { LocalImage, Navbar } from '@/components';
import { EUserIdentityEnum } from '@/constants';
import { authStore } from '@/stores';
import { Animate, Button } from '@nutui/nutui-react-taro';
import { Text, View } from '@tarojs/components';
import { redirectTo } from '@tarojs/taro';
import { useEffect, useState } from 'react';
import './index.less';

export default function IdentityComp() {
  const [isShow, setIsShow] = useState(false);

  const toHome = (identity: EUserIdentityEnum) => {
    const { preIdentity, setIdentityState } = authStore;
    // 跳转之前先进行判断，若选择的当前身份与上一次身份相同，则不清除登录态；反之则清除
    if (preIdentity !== identity) {
      // 说明与上次选择的身份不一样
      if (preIdentity === EUserIdentityEnum.Landlord) {
        // 清除房东登录态
        landlordLogout();
      } else if (preIdentity === EUserIdentityEnum.Tenant) {
        // 清除租客登录态
        tenantLogout();
      }
    }
    setIdentityState(identity);
    redirectTo({ url: '/pages/tabbar/index' });
  };

  useEffect(() => {
    if (authStore.identity) {
      redirectTo({ url: '/pages/tabbar/index' });
      return;
    }
    setIsShow(true);
  }, []);

  return (
    <>
      {isShow ? (
        <Navbar>
          <View className='identity-page'>
            <View className='tenant-container'>
              <LocalImage name='tenant' className='w-[200px]' mode='widthFix' />
              <Animate type='breath' loop>
                <Button
                  type='primary'
                  size='large'
                  className='btn'
                  onTap={() => toHome(EUserIdentityEnum.Tenant)}
                >
                  我是租客
                </Button>
              </Animate>
            </View>
            <View className='flex items-center'>
              <View className='split-line' />
              <Text className='split-text'>或者</Text>
              <View className='split-line' />
            </View>
            <View className='landlord-container'>
              <LocalImage
                name='landlord'
                className='w-[200px]'
                mode='widthFix'
              />
              <Animate type='breath' loop>
                <Button
                  type='primary'
                  size='large'
                  className='btn'
                  onTap={() => toHome(EUserIdentityEnum.Landlord)}
                >
                  我是房东
                </Button>
              </Animate>
            </View>
          </View>
        </Navbar>
      ) : null}
    </>
  );
}
