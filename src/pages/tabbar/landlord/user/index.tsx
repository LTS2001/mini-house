import { getTenantsByLandlordId, switchIdentity } from '@/business';
import { Domain, Image, LocalIcon, Logout, Navbar } from '@/components';
import useSocket from '@/hooks/useSocket';
import {
  authStore,
  houseStore,
  leaseStore,
  repairStore,
  userStore,
} from '@/stores';
import { Text, View } from '@tarojs/components';
import { navigateTo } from '@tarojs/taro';
import { observer } from 'mobx-react-lite';
import { useEffect, useMemo } from 'react';

function LandlordUserComp() {
  const { user, releaseTenant } = userStore;
  const { isLogin } = authStore;
  const { pendingLeaseNum } = leaseStore;
  const { pendingLandlordRepairNum } = repairStore;
  const { getWebSocketMessage } = useSocket();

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
        icon: <LocalIcon name='maintenance' />,
        text: '房屋维修',
        name: 'houseRepair',
        to: '/pages/landlordReport/index',
        notice: pendingLandlordRepairNum,
      },
      {
        icon: <LocalIcon name='lease' />,
        text: '租赁申请',
        name: 'leaseApplication',
        to: '/pages/leaseNotice/index',
        notice: pendingLeaseNum,
      },
      {
        icon: <LocalIcon name='complaint' />,
        text: '投诉建议',
        name: 'complaint',
        to: '/pages/complaintList/index',
        notice: 0,
      },
    ],
    [pendingLeaseNum, pendingLandlordRepairNum]
  );

  useEffect(() => {
    // 获取该房东已经租赁房屋的租客信息列表
    getTenantsByLandlordId();
    getWebSocketMessage();
  }, [user?.id]);

  return (
    <Navbar>
      <View
        onClick={() =>
          navigateTo({
            url: isLogin ? '/pages/selfInfo/index' : '/pages/login/index',
          })
        }
        className='flex flex-col justify-center items-center w-full h-[300px] bg-gradient-to-br from-mini-first from-0% to-mini-second to-90% text-font-second'
      >
        <LocalIcon
          name='switch-identity'
          onClick={switchIdentity}
          className='self-start ml-4'
        />
        <Image
          src={user?.headImg}
          className='rounded-full shadow-[1px_1px_5px_2px_var(--box-shadow2)] w-[120px] h-[120px]'
        />
        <View className='text-[20px] mt-2 font-bold'>
          {isLogin ? user?.name : '请登录'}
        </View>
      </View>
      <View className='flex justify-between px-5 -mt-[50px] '>
        <View className='flex flex-col justify-center items-center shadow-lg border border-split-line rounded-[10px] w-[40%] h-[100px] bg-bg-first'>
          <View className='text-[40px] text-mini-first font-bold'>
            {houseStore.houseNumberTotal}
          </View>
          <Text>已有房屋</Text>
        </View>
        <View
          className='flex flex-col justify-center items-center border shadow-lg border-split-line rounded-[10px] w-[40%] h-[100px] bg-bg-first'
          onClick={() => {
            if (!releaseTenant?.length) {
              return;
            }
            navigateTo({ url: '/pages/existTenant/index' });
          }}
        >
          <View className='text-[40px] text-mini-first font-bold'>
            {releaseTenant?.length}
          </View>
          <View className='title'>已有租客</View>
        </View>
      </View>
      <View className='mt-8 mx-4'>
        <Domain domainList={domainList} isLogin={isLogin} />
      </View>
      <Logout isLogin={isLogin} />
    </Navbar>
  );
}

export default observer(LandlordUserComp);
