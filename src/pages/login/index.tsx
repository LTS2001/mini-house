import { getUserInfo, userLogin } from '@/business';
import { LocalIcon, Navbar } from '@/components';
import LocalImage from '@/components/LocalImage';
import { EUserIdentityEnum } from '@/constants';
import useIdentity from '@/hooks/useIdentity';
import authStore from '@/stores/auth';
import systemStore from '@/stores/system';
import { Input } from '@nutui/nutui-react-taro';
import { Button, Text, View } from '@tarojs/components';
import {
  getSystemInfoSync,
  navigateBack,
  navigateTo,
  showToast,
} from '@tarojs/taro';
import { observer } from 'mobx-react-lite';
import { useEffect, useState } from 'react';
import './index.less';

const Login = () => {
  const { userRegistry } = useIdentity();
  const [phone, setPhone] = useState<string>('15361721931');
  const [password, setPassword] = useState<string>('123456');
  const [checkPassword, setCheckPassword] = useState<string>('');
  const [isRegister, setIsRegister] = useState(false);
  const { statusBarHeight } = getSystemInfoSync();
  /**
   * 处理获取手机号
   */
  const handleLogin = async () => {
    if (!isRegister) {
      // 登录请求
      await userLogin(phone, password);
      // 获取用户信息
      await getUserInfo();
      navigateBack();
    } else {
      // 注册请求
      await userRegistry(phone, password, checkPassword);
      setIsRegister(false);
      showToast({
        title: '注册成功',
        icon: 'success',
      });
    }
  };

  useEffect(() => {
    // 清除填写的信息
    setPhone('');
    setPassword('');
    setCheckPassword('');
  }, [isRegister]);

  const getIdentityName = () => {
    switch (authStore.identity) {
      case EUserIdentityEnum.Tenant:
        return '租客';
      case EUserIdentityEnum.Landlord:
        return '房东';
      default:
        return '';
    }
  };

  return (
    <Navbar
      className='login-container flex flex-col'
      style={{ paddingTop: statusBarHeight + 'px' }}
    >
      <LocalIcon
        className='ml-8 mt-4'
        name='home-icon'
        onClick={() => navigateTo({ url: '/pages/tabbar/index' })}
      />
      <LocalImage name='logo' className='w-36 h-36 self-center mt-8' />
      <View className='text mt-6'>
        <View className='text-wrap1'>
          <Text className='text-hello'>您好，</Text>
          <Text className='text-identity'>{getIdentityName()}</Text>
        </View>
        <View className='text-wrap2'>
          <Text className='text-welcome'>欢迎使用</Text>
          <Text className='text-name'>LTS行间小筑</Text>
        </View>
      </View>
      <View className='form-input-wrap'>
        <View className='input-wrap'>
          <LocalIcon name='phone-icon' className='icon w-2' />
          <Input
            placeholder='请输入手机号'
            value={phone}
            maxLength={11}
            onChange={(val) => setPhone(val)}
            type='number'
            className='input'
          />
        </View>
        <View className='input-wrap'>
          <LocalIcon name='password-icon' className='icon' />
          <Input
            placeholder='请输入密码'
            value={password}
            onChange={(val) => setPassword(val)}
            type='password'
            className='input'
          />
        </View>
        {isRegister && (
          <View className='input-wrap'>
            <LocalIcon name='password-icon' className='icon' />
            <Input
              placeholder='请再次输入密码'
              value={checkPassword}
              onChange={(val) => setCheckPassword(val)}
              type='password'
              className='input'
            />
          </View>
        )}
        <Button className='btn' onClick={handleLogin}>
          {isRegister ? '注册' : '登录'}
        </Button>
        {isRegister && (
          <Button className='btn' onClick={() => setIsRegister(false)}>
            返回登录
          </Button>
        )}
      </View>
      {!isRegister && systemStore.systemConfig?.registryEntry === 1 && (
        <View className='register'>
          新用户？
          <Text className='register-entry' onClick={() => setIsRegister(true)}>
            立即注册
          </Text>
        </View>
      )}
    </Navbar>
  );
};

export default observer(Login);
