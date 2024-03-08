import { Image, View, Button } from '@tarojs/components';
import { observer } from 'mobx-react-lite';
import settingImg from '@/static/images/icon/setting.png';
import maintenanceImg from '@/static/images/icon/maintenance.png';
import leaseImg from '@/static/images/icon/lease.png';
import arrowImg from '@/static/images/icon/arrow-right.png';
import './index.less';
import Taro from '@tarojs/taro';
import { useEffect, useState } from 'react';
import ImgUrl from '@/auxiliary/constant/ImgUrl';
import AlterComp from '@/components/Alter';
import houseStore from '@/stores/HouseStore';
import userStore from '@/stores/UserStore';
import authenticateStore from '@/stores/AuthenticateStore';
import useIdentity from '@/hooks/useIdentity';
import useEnhance from '@/hooks/useEnhance';

function User() {
  const {landlordLogout} = useEnhance();
  const {user, setUser} = userStore;
  const {isLogin} = authenticateStore;
  const {getUserInfo} = useIdentity();
  // 确认退出登录弹出框
  const [logoutPopupVisible, setLogoutPopupVisible] = useState(false);

  /**
   * 跳转登录页面
   */
  const toLogin = () => {
    isLogin ? Taro.navigateTo({
      url: '/pages/selfInfo/index'
    }) : Taro.navigateTo({
      url: '/pages/login/index',
    });
  };

  /**
   * 获取用户信息
   */
  const getUser = async () => {
    const res: any = await getUserInfo();
    setUser(res);
  };

  useEffect(() => {
    getUser();
  }, []);


  /**
   * 退出登录
   */
  const confirmLogout = () => {
    landlordLogout();
    setLogoutPopupVisible(false);
    Taro.showToast({
      title: '已退出登录！',
    });
  };


  return (
    <View className='user-container light'>
      <View
        onClick={ toLogin }
        className='header'
      >
        <Image
          src={
            user?.headImg && isLogin ?
              `${ ImgUrl.serverRoot }/${ user?.headImg }` :
              `${ ImgUrl.serverRoot }/male.png`
          }
          className='header-img'
        />
        <View className='header-name font-bold'>
          { isLogin ? user?.name : '请登录' }
        </View>
      </View>
      <View className='info'>
        <View className='have-house'>
          <View className='count font-bold'>{ houseStore.houseNumberTotal }</View>
          <View className='title'>已有房屋</View>
        </View>
        <View className='have-tenant'>
          <View className='count font-bold'>0</View>
          <View className='title'>已有租客</View>
        </View>
      </View>
      <View className='body'>
        <View className='setting' onClick={ () => Taro.navigateTo({url: '/pages/selfInfo/index'}) }>
          <Image src={ settingImg } className='icon'/>
          <View className='text'>个人设置</View>
          <Image src={ arrowImg } className='arrow-icon'/>
        </View>
        <View className='maintenance'>
          <Image src={ maintenanceImg } className='icon'/>
          <View className='text'>房屋报修</View>
          <Image src={ arrowImg } className='arrow-icon'/>
        </View>
        <View className='lease'>
          <Image src={ leaseImg } className='icon'/>
          <View className='text'>租赁申请</View>
          <Image src={ arrowImg } className='arrow-icon'/>
        </View>
      </View>
      { isLogin && (
        <Button className='logout-btn' onClick={ () => setLogoutPopupVisible(true) }>
          退出登录
        </Button>
      ) }
      <AlterComp
        visible={ logoutPopupVisible }
        onClose={ () => setLogoutPopupVisible(false) }
        onConfirm={ confirmLogout }
        content='您确定要退出登录吗？'
      />
    </View>
  );
}

export default observer(User);
