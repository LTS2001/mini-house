import { useState } from 'react';
import Taro from '@tarojs/taro';
import { Button, Image, View } from '@tarojs/components';
import LogoImg from '@/static/images/common/logo.png';
import UserLandlordBusiness from '@/auxiliary/business/UserLandlordBusiness';
import Authentication from '@/auxiliary/constant/Authentication';
import Navbar from '@/auxiliary/components/navbar';
import GetPhoneNumberPopup from '@/components/getPhoneNumberPopup';
import './index.less';

const Login = () => {
  const [isShow, setIsShow] = useState(false);
  /**
   * 处理获取手机号
   */
  const handleLogin = async () => {
    try {
      // 发送登录请求
      await UserLandlordBusiness.postUserLandlordLogin('18125275362');
      // 隐藏获取手机号登录popup
      setIsShow(false);
      Taro.setStorageSync(Authentication.isLogin, true);
      Taro.navigateTo({
        url: '/pages/tabbar/index',
      });
    } catch (e) {
      Taro.showToast({
        title: e.errMsg,
        icon: 'error',
      });
    }
  };
  return (
    <Navbar className='login-container'>
      <View className='login-bg'>
        <Image src={ LogoImg } className='logo'/>
        <View className='text'>欢迎使用Mini House</View>
        <Button className='btn' onClick={ () => setIsShow(true) }>
          微信快速登录
        </Button>
      </View>
      <GetPhoneNumberPopup
        visible={ isShow }
        onClose={ () => setIsShow(false) }
        onConfirm={ handleLogin }
      />
    </Navbar>
  );
};

export default Login;
