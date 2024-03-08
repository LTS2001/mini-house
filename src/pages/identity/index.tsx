import { useEffect, useState } from 'react';
import { redirectTo } from '@tarojs/taro';
import { Button, Animate } from '@nutui/nutui-react-taro';
import { Image, Text, View } from '@tarojs/components';
import LandlordImg from '@/static/images/identity/landlord.png';
import TenantImg from '@/static/images/identity/tenant.png';
import './index.less';
import Navbar from '@/auxiliary/components/navbar';
import Authentication from '@/auxiliary/constant/Authentication';
import authenticateStore from '@/stores/AuthenticateStore';

export default function IdentityComp() {
  const [isShow, setIsShow] = useState(false);

  const toHome = (identity: typeof Authentication.LANDLORD | typeof Authentication.TENANT) => {
    authenticateStore.setIdentityState(identity);
    redirectTo({url: '/pages/tabbar/index'});
  };

  useEffect(() => {
    if (authenticateStore.identity) {
      redirectTo({url: '/pages/tabbar/index'});
      return;
    }
    setIsShow(true);
  }, []);

  return (
    <>
      { isShow ? (
        <Navbar>
          <View className='identity-page'>
            <View className='tenant-container'>
              <Image
                src={ TenantImg }
                mode='widthFix'
                style={ {width: '200px'} }
              />
              <Animate type='breath' loop>
                <Button
                  type='primary'
                  size='large'
                  className='btn'
                  onTap={ () => toHome(Authentication.TENANT) }
                >
                  我要找房子
                </Button>
              </Animate>
            </View>
            <View className='flex items-center'>
              <View className='split-line'/>
              <Text className='split-text'>或者</Text>
              <View className='split-line'/>
            </View>
            <View className='landlord-container'>
              <Image
                src={ LandlordImg }
                mode='widthFix'
                style={ {width: '200px'} }
              />
              <Animate type='breath' loop>
                <Button
                  type='primary'
                  size='large'
                  className='btn'
                  onTap={ () => toHome(Authentication.LANDLORD) }
                >
                  我要出租房子
                </Button>
              </Animate>
            </View>
          </View>
        </Navbar>
      ) : null }
    </>
  );
}
