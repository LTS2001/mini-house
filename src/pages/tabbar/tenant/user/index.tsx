import { Button, Image, View } from '@tarojs/components';
import Taro, { navigateTo, showToast } from '@tarojs/taro';
import settingImg from '@/static/images/icon/setting.png';
import arrowImg from '@/static/images/icon/arrow-right.png';
import repairRecordImg from '@/static/images/icon/repair-report.png';
import myCollectImg from '@/static/images/icon/collect.png';
import rentalHistoryImg from '@/static/images/icon/rental-history.png';
import AlterComp from '@/components/Alter';
import Navbar from '@/components/Navbar';
import './index.less';
import { useEffect, useState } from 'react';
import authStore from '@/stores/AuthStore';
import useIdentity from '@/hooks/useIdentity';
import ImageConstant from '@/constant/ImageConstant';
import userStore from '@/stores/UserStore';
import { observer } from 'mobx-react-lite';
import useEnhance from '@/hooks/useEnhance';
import systemStore from '@/stores/SystemStore';

const TenantUserComp = () => {
  const {getUserInfo} = useIdentity();
  const {tenantLogout} = useEnhance();

  // 确认退出登录弹出框
  const [logoutPopupVisible, setLogoutPopupVisible] = useState(false);

  // 功能区列表
  const [domainList] = useState([{
    icon: <Image src={ settingImg } className='icon'/>,
    text: '个人设置',
    name: 'personalSettings',
    to: '/pages/selfInfo/index',
  }, {
    icon: <Image src={ repairRecordImg } className='icon'/>,
    text: '报修记录',
    name: 'repairRecord',
    to: '/pages/selfInfo/index',
  }, {
    icon: <Image src={ myCollectImg } className='icon'/>,
    text: '我的收藏',
    name: 'myCollect',
    to: '/pages/selfInfo/index',
  }, {
    icon: <Image src={ rentalHistoryImg } className='icon'/>,
    text: '租房历史',
    name: 'rentalHistory',
    to: '/pages/selfInfo/index',
  }]);

  /**
   * 去登录
   */
  const toLogin = () => {
    authStore.isLogin ?
      navigateTo({
        url: '/pages/selfInfo/index',
      }) :
      navigateTo({
        url: '/pages/login/index',
      });
  };

  /**
   * 获取用户信息
   */
  const getUser = async () => {
    const user: any = await getUserInfo();
    userStore.setUser(user);
  };

  useEffect(() => {
    getUser();
  }, []);

  /**
   * 确认退出登录
   */
  const confirmLogout = () => {
    tenantLogout();
    setLogoutPopupVisible(false);
    Taro.showToast({
      title: '已退出登录！',
    });
  };

  /**
   * 去房东功能区详细页面
   * @param url 页面路径
   */
  const toTenantDetail = (url: string) => {
    if (!authStore.isLogin) {
      showToast({
        title: '请先登录！',
        icon: 'error'
      });
      return;
    }
    navigateTo({
      url
    });
  };

  return (
    <Navbar className='tenant-user-container' style={ {height: systemStore.notNavbarContainerHeight} }>
      <View className='bg-header'>
      </View>
      <View className='user-main'>
        <View
          onClick={ toLogin }
          className='user-info'
        >
          <View className='img-wrap'>
            <Image
              src={
                userStore.user?.headImg ?
                  `${ ImageConstant.SERVER_ROOT }/${ userStore.user?.headImg }` :
                  `${ ImageConstant.SERVER_ROOT }/common/male.png` }
            />
          </View>
          <View
            className='user-name font-bold'>{ authStore.isLogin ? userStore.user?.name : '请登录' }</View>
        </View>
        <View className='body'>
          {
            domainList.map(domain => {
              return (
                <View
                  key={ domain.name }
                  onClick={ () => toTenantDetail(domain.to) }
                  className='domain-item'
                >
                  { domain.icon }
                  <View className='text'>{ domain.text }</View>
                  <Image src={ arrowImg } className='arrow-icon'/>
                </View>
              );
            })
          }
        </View>
      </View>
      { authStore.isLogin && (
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
    </Navbar>
  );
};

export default observer(TenantUserComp);
