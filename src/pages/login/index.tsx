import { useState } from 'react';
import Taro from '@tarojs/taro';
import { Button, Image, View } from '@tarojs/components';
import { Popup } from '@nutui/nutui-react-taro';

import LogoImg from '@/static/images/common/logo.png';
import WarningImg from '@/static/images/icon/warning.png';
import GreenCheckmarkImg from '@/static/images/icon/green-checkmark.png';

import UserLandlordBusiness from '@/auxiliary/business/UserLandlordBusiness';
import Authentication from '@/auxiliary/constant/Authentication';
import Navbar from '@/auxiliary/components/navbar';

import './index.less';

const Login = () => {
  const [isShow, setIsShow] = useState(false);
  /**
   * 处理获取手机号
   */
  const handleLogin = async () => {
    try {
      Taro.showLoading();
      // 发送登录请求
      const res = await UserLandlordBusiness.postUserLandlordLogin(
        '18125275362'
      );
      if (res) {
        // 隐藏获取手机号登录popup
        setIsShow(false);
        Taro.setStorageSync(Authentication.isLogin, true);
        Taro.navigateTo({
          url: '/pages/tabbar/index',
        });
      }
      Taro.hideLoading();
    } catch (e) {
      Taro.showToast({
        title: e.errMsg,
        icon: 'error',
      });
      console.log('e', e);
    }
  };
  return (
    <Navbar className='login-container'>
      <View className='login-bg'>
        <Image src={LogoImg} className='logo' />
        <View className='text'>欢迎使用Mini House</View>
        <Button className='btn' onClick={() => setIsShow(true)}>
          微信快速登录
        </Button>
      </View>
      <Popup
        position='bottom'
        visible={isShow}
        onClose={() => setIsShow(false)}
        className='login-popup'
      >
        <View className='brand'>
          <Image src={LogoImg} className='brand-icon' />
          <View className='brand-title font-bold'>Mini House</View>
          <Image src={WarningImg} className='brand-warn' />
        </View>
        <View className='explain'>
          <View className='explain-title font-bold'>申请获取你的手机号</View>
          <View className='explain-body'>为了更好的服务客户</View>
        </View>
        <View className='phone'>
          <View className='phone-number font-bold'>181****5362</View>
          <View className='phone-explain'>微信绑定号码</View>
          <Image className='phone-icon' src={GreenCheckmarkImg} />
        </View>
        <View className='other'>使用其他手机号码</View>
        <View className='btn-popup'>
          <View
            className='btn-reject font-bold'
            onClick={() => setIsShow(false)}
          >
            拒绝
          </View>
          <View className='btn-allow font-bold' onClick={handleLogin}>
            允许
          </View>
        </View>
      </Popup>
    </Navbar>
  );
};

export default Login;
