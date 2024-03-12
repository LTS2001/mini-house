import { useState } from 'react';
import { navigateTo, getCurrentInstance, navigateBack } from '@tarojs/taro';
import { Button, Image, View } from '@tarojs/components';
import LogoImg from '@/static/images/common/logo.png';
import LandlordBusiness from '@/business/LandlordBusiness';
import Navbar from '@/components/Navbar';
import GetPhoneNumberPopup from '@/components/GetPhoneNumberPopup';
import './index.less';
import authenticateStore from '@/stores/AuthStore';
import AuthConstant from '@/constant/AuthConstant';
import TenantBusiness from '@/business/TenantBussiness';
import BusinessConstant from '@/constant/BusinessConstant';
import userStore from '@/stores/UserStore';
import useIdentity from '@/hooks/useIdentity';

const Login = () => {
  const $instance = getCurrentInstance();
  const [getPhoneNumberPopupVisible, setGetPhoneNumberPopupVisible] = useState(false);
  /**
   * 处理获取手机号
   */
  const handleLogin = async () => {
    // 发送登录请求
    if (authenticateStore.identity === AuthConstant.LANDLORD) {
      await LandlordBusiness.landlordLogin('18125275362');
    } else if (authenticateStore.identity === AuthConstant.TENANT) {
      await TenantBusiness.tenantLogin('15024259512');
    }
    // 获取用户信息
    const user: any = await useIdentity().getUserInfo();
    userStore.setUser(user);
    // 隐藏获取手机号登录popup
    setGetPhoneNumberPopupVisible(false);

    // 若参数中传递了execute参数且值为EXECUTE_BACK
    if ($instance.router?.params.execute === BusinessConstant.EXECUTE_BACK) {
      navigateBack();
      return;
    }
    navigateTo({
      url: '/pages/tabbar/index',
    });
  };
  return (
    <Navbar className='login-container'>
      <View className='login-bg'>
        <Image src={ LogoImg } className='logo'/>
        <View className='text'>欢迎使用Mini House</View>
        <Button className='btn' onClick={ () => setGetPhoneNumberPopupVisible(true) }>
          微信快速登录
        </Button>
      </View>
      <GetPhoneNumberPopup
        visible={ getPhoneNumberPopupVisible }
        onClose={ () => setGetPhoneNumberPopupVisible(false) }
        onConfirm={ handleLogin }
        phone={ authenticateStore.identity === AuthConstant.LANDLORD ? '18125275362' : '15024259512' }
      />
    </Navbar>
  );
};

export default Login;
