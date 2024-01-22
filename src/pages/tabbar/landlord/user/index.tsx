import { Image, View, Button, Text } from "@tarojs/components";
import headerImg from "@/static/images/common/head_img.jpg";
import settingImg from "@/static/images/icon/setting.png";
import maintenanceImg from "@/static/images/icon/maintenance.png";
import leaseImg from "@/static/images/icon/lease.png";
import arrowImg from "@/static/images/icon/arrow-right.png";
import "./index.less";
import Taro from "@tarojs/taro";
import { useEffect, useState } from "react";
import UserLandlordBusiness from "@/auxiliary/business/UserLandlordBusiness";
import ResponseCode from "@/auxiliary/constant/ResponseCode";
import { UserLandlordEntity } from "@/auxiliary/entities/UserLandlordEntity";
import Authentication from "@/auxiliary/constant/Authentication";
import { Input, Popup, Uploader } from "@nutui/nutui-react-taro";

function User() {
  // 用户信息
  const [user, setUser] = useState<UserLandlordEntity.IUserLandlord>();
  // 是否登录
  const [isLogin, setIsLogin] = useState(false);
  // 是否正在获取用户信息
  let isGetUser = false;
  // 个人设置popup
  const [isSettingVisible, setIsSettingVisible] = useState(false);
  // 确认推出登录弹出框
  const [isLogout, setIsLogout] = useState(false);

  /**
   * 跳转登录页面
   */
  const toLogin = () => {
    if (isLogin) return;
    Taro.navigateTo({
      url: "/pages/login/index",
    });
  };

  /**
   * 获取用户信息
   */
  const getUserData = async () => {
    Taro.showLoading();
    try {
      if (isGetUser) return;
      isGetUser = true;
      const res: any = await UserLandlordBusiness.getUserLandlord();
      if (res.code == ResponseCode.success && res.data) {
        setUser(res.data);
        setIsLogin(true);
        Taro.hideLoading();
      } else {
        setIsLogin(false);
        Taro.showToast({
          title: "请登录！",
          icon: "error",
        });
      }
    } finally {
      isGetUser = false;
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
  // 图片上传地址
  const uploadUrl = "";
  // const beforeUpload = async (files: File[]) => {
  //
  // }

  const hideLogoutPopup = () => {
    setIsLogout(false);
  };

  return (
    <View className='user-container light'>
      <View className='header'>
        <Image src={headerImg} className='header-img' onClick={toLogin} />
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
        <View className='setting' onClick={() => setIsSettingVisible(true)}>
          <Image src={settingImg} className='icon' />
          <View className='text'>个人设置</View>
          <Image src={arrowImg} className='arrow-icon' />
        </View>
        <View className='maintenance'>
          <Image src={maintenanceImg} className='icon' />
          <View className='text'>房屋报修</View>
          <Image src={arrowImg} className='arrow-icon' />
        </View>
        <View className='lease'>
          <Image src={leaseImg} className='icon' />
          <View className='text'>租赁申请</View>
          <Image src={arrowImg} className='arrow-icon' />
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
      <Popup
        position='bottom'
        visible={isSettingVisible}
        onClose={() => setIsSettingVisible(false)}
        className='setting-popup'
      >
        <View className='title'>
          <Text className='cancel' onClick={() => setIsSettingVisible(false)}>
            取消
          </Text>
          <Text className='title-text'>修改个人信息</Text>
          <Text className='confirm'>确认</Text>
        </View>
        <View className='name'>
          <Text>姓名：</Text>
          <Input placeholder='请输入您的姓名' />
        </View>
        <View className='uploader-img'>
          <Text>头像：</Text>
          <Uploader url={uploadUrl} />
        </View>
      </Popup>
    </View>
  );
}

export default User;
