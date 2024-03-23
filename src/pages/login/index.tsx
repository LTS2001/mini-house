import { useState } from 'react';
import { navigateTo, getCurrentInstance, navigateBack } from '@tarojs/taro';
import { Button, Image, View } from '@tarojs/components';
import LogoImg from '@/static/images/common/logo.png';
import Navbar from '@/components/Navbar';
import './index.less';
import BusinessConstant from '@/constant/BusinessConstant';
import useIdentity from '@/hooks/useIdentity';
import { Input } from '@nutui/nutui-react-taro';
import systemStore from '@/stores/SystemStore';

const Login = () => {
  const {userLogin, getUserInfo} = useIdentity();
  const $instance = getCurrentInstance();
  const [phone, setPhone] = useState<string>('18125275362');
  const [password, setPassword] = useState<string>('123456');
  /**
   * 处理获取手机号
   */
  const handleLogin = async () => {
    // 发送登录请求
    await userLogin(phone, password);
    // 获取用户信息
    await getUserInfo();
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
        <View className='flex justify-center'>
          <Image src={ LogoImg } className='logo' mode='widthFix' style={ {marginTop: systemStore.navbarHeight} }/>
        </View>
        <View className='text'>欢迎使用Mini House</View>
        <View className='form-input-wrap'>
          <Input
            placeholder='请输入手机号'
            value={ phone }
            onChange={ (val) => setPhone(val) }
            type='number'
            className='input'
          />
          <Input
            placeholder='请输入密码'
            value={ password }
            onChange={ (val) => setPassword(val) }
            type='number'
            className='input'
          />
          <Button className='btn' onClick={ handleLogin }>
            微信快速登录
          </Button>
        </View>
      </View>
      {/*<GetPhoneNumberPopup*/ }
      {/*  visible={ getPhoneNumberPopupVisible }*/ }
      {/*  onClose={ () => setGetPhoneNumberPopupVisible(false) }*/ }
      {/*  onConfirm={ handleLogin }*/ }
      {/*  phone={ authenticateStore.identity === AuthConstant.LANDLORD ? '18125275362' : '15024259512' }*/ }
      {/*/>*/ }
    </Navbar>
  );
};

export default Login;
