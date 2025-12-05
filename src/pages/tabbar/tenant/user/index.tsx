import { View } from '@tarojs/components';
import { navigateTo } from '@tarojs/taro';
import { useMemo } from 'react';
import { authStore, userStore } from '@/stores';
import { observer } from 'mobx-react-lite';
import { Navbar, Image, Logout, Domain, LocalIcon } from '@/components';
import './index.less';
import { switchIdentity } from '@/business';

const TenantUserComp = () => {
  const { user } = userStore;
  const { isLogin } = authStore;

  // 功能区列表
  const domainList = useMemo(
    () => [
      {
        icon: <LocalIcon name='setting' />,
        text: '个人设置',
        name: 'personalSettings',
        to: '/pages/selfInfo/index',
        notice: 0,
      },
      {
        icon: <LocalIcon name='repair-report' />,
        text: '报修记录',
        name: 'repairRecord',
        to: '/pages/tenantReport/index',
        notice: 0,
      },
      {
        icon: <LocalIcon name='collect' />,
        text: '我的收藏',
        name: 'myCollect',
        to: '/pages/tenantCollect/index',
        notice: 0,
      },
      {
        icon: <LocalIcon name='rental-history' />,
        text: '租房历史',
        name: 'rentalHistory',
        to: '/pages/tenantRefundHistory/index',
        notice: 0,
      },
      {
        icon: <LocalIcon name='complaint' />,
        text: '投诉建议',
        name: 'complaint',
        to: '/pages/complaintList/index',
        notice: 0,
      },
    ],
    []
  );

  return (
    <Navbar
      className='tenant-user-container'
      // style={{ height: systemStore.notNavbarHaveTabbarHeight }}
    >
      <View className='bg-header'>
        {/* <Image
          src={SwitchIdentityImg}
          className='switch-identity-icon'
          style={{ top: systemStore.navbarHeight - 36 + 'px' }}
          onClick={switchIdentity}
        /> */}
        <LocalIcon
          name='switch-identity'
          className='switch-identity-icon'
          onClick={switchIdentity}
        />
      </View>
      <View className='user-main'>
        <View
          onClick={() =>
            navigateTo({
              url: isLogin ? '/pages/selfInfo/index' : '/pages/login/index',
            })
          }
          className='user-info'
        >
          <View className='img-wrap'>
            <Image src={user?.headImg} />
          </View>
          <View className='user-name font-bold'>
            {isLogin ? user?.name : '请登录'}
          </View>
        </View>
        <Domain domainList={domainList} isLogin={isLogin} />
      </View>
      <Logout isLogin={isLogin} />
    </Navbar>
  );
};

export default observer(TenantUserComp);
