import { landlordLogout } from '@/business';
import AlterComp from '@/components/Alter';
import AuthConstant from '@/constant/AuthConstant';
import useTenant from '@/hooks/useTenant';
import authStore from '@/stores/auth';
import { Button, View } from '@tarojs/components';
import { showToast } from '@tarojs/taro';
import { useState } from 'react';
interface IProps {
  isLogin: boolean;
}
const Logout = (props: IProps) => {
  const { isLogin } = props;
  const [logoutPopupVisible, setLogoutPopupVisible] = useState(false);
  const { tenantLogout } = useTenant();
  const { identity } = authStore;
  const { TENANT, LANDLORD } = AuthConstant;
  /**
   * 确认退出登录
   */
  const confirmLogout = () => {
    if (identity === LANDLORD) {
      landlordLogout();
    } else if (identity === TENANT) {
      tenantLogout();
    }
    setLogoutPopupVisible(false);
    showToast({
      title: '已退出登录！',
    });
  };
  return (
    <View className='mx-8 mt-8'>
      {isLogin && (
        <Button
          className='bg-mini-first text-font-second'
          onClick={() => setLogoutPopupVisible(true)}
        >
          退出登录
        </Button>
      )}
      <AlterComp
        visible={logoutPopupVisible}
        onClose={() => setLogoutPopupVisible(false)}
        onConfirm={confirmLogout}
        content='您确定要退出登录吗？'
      />
    </View>
  );
};

export default Logout;
