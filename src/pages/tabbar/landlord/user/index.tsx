import {Image, View, Button} from "@tarojs/components";
import settingImg from "@/static/images/icon/setting.png";
import maintenanceImg from "@/static/images/icon/maintenance.png";
import leaseImg from "@/static/images/icon/lease.png";
import arrowImg from "@/static/images/icon/arrow-right.png";
import "./index.less";
import Taro, {useDidShow} from "@tarojs/taro";
import {useEffect, useState} from "react";
import UserLandlordBusiness from "@/auxiliary/business/UserLandlordBusiness";
import {UserLandlordEntity} from "@/auxiliary/entities/UserLandlordEntity";
import Authentication from "@/auxiliary/constant/Authentication";
import {Popup} from "@nutui/nutui-react-taro";
import ImgUrl from "@/auxiliary/constant/ImgUrl";
import defaultLandlord from '@/static/images/identity/landlord.png';
// import defaultTenant from '@/static/images/identity/tenant.png';

function User() {
  // 用户信息
  const [user, setUser] = useState<UserLandlordEntity.IUserLandlord>();
  // 是否登录
  const [isLogin, setIsLogin] = useState(false);
  // 确认推出登录弹出框
  const [isLogout, setIsLogout] = useState(false);

  /**
   * 跳转登录页面
   */
  const toLogin = () => {
    isLogin ? Taro.navigateTo({
      url: '/pages/selfInfo/index'
    }) : Taro.navigateTo({
      url: "/pages/login/index",
    });
  };

  /**
   * 获取用户信息
   */
  const getUserData = async () => {
    try {
      const res: any = await UserLandlordBusiness.getUserLandlord();
      setUser(res);
      setIsLogin(true);
    } catch (e) {
      setIsLogin(false);
      Taro.showToast({
        title: "请登录！",
        icon: "error",
      });
    }
  };

  useEffect(() => {
    getUserData();
  }, []);

  useEffect(() => {
    Taro.setStorageSync(Authentication.isLogin, isLogin);
  }, [isLogin]);

  /**
   * 退出登录
   */
  const logout = () => {
    setIsLogout(false);
    setIsLogin(false);
    Taro.removeStorageSync(Authentication.Token);
    Taro.showToast({
      title: "已退出登录！",
    });
  };

  const hideLogoutPopup = () => {
    setIsLogout(false);
  };

  useDidShow(() => {
    getUserData();
  });

  return (
    <View className='user-container light'>
      <View
        onClick={toLogin}
        className='header'
      >
        <Image
          src={user?.headImg ? `${ImgUrl.serverRoot}/${user?.headImg}` : defaultLandlord}
          className='header-img'
        />
        <View className='header-name font-bold'>
          {isLogin ? user?.name : "请登录"}
        </View>
      </View>
      <View className='info'>
        <View className='have-house'>
          <View className='count font-bold'>0</View>
          <View className='title'>已有房屋</View>
        </View>
        <View className='have-tenant'>
          <View className='count font-bold'>0</View>
          <View className='title'>已有租客</View>
        </View>
      </View>
      <View className='body'>
        <View className='setting' onClick={() => Taro.navigateTo({url: '/pages/selfInfo/index'})}>
          <Image src={settingImg} className='icon'/>
          <View className='text'>个人设置</View>
          <Image src={arrowImg} className='arrow-icon'/>
        </View>
        <View className='maintenance'>
          <Image src={maintenanceImg} className='icon'/>
          <View className='text'>房屋报修</View>
          <Image src={arrowImg} className='arrow-icon'/>
        </View>
        <View className='lease'>
          <Image src={leaseImg} className='icon'/>
          <View className='text'>租赁申请</View>
          <Image src={arrowImg} className='arrow-icon'/>
        </View>
      </View>
      {isLogin && (
        <Button className='logout-btn' onClick={() => setIsLogout(true)}>
          退出登录
        </Button>
      )}
      <Popup
        visible={isLogout}
        onClose={hideLogoutPopup}
        closeable
        className='logout-popup'
      >
        <View className='title font-bold'>温馨提示</View>
        <View className='main'>您确定要退出登录吗？</View>
        <View className='btn-group'>
          <Button className='cancel' onClick={hideLogoutPopup}>
            取消
          </Button>
          <Button className='confirm' onClick={logout}>
            确定
          </Button>
        </View>
      </Popup>
    </View>
  );
}

export default User;
