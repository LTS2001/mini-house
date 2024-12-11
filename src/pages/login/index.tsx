import { useState } from "react";
import { getCurrentInstance, navigateBack, navigateTo } from "@tarojs/taro";
import { Button, Image, View } from "@tarojs/components";
import Navbar from "@/components/Navbar";
import "./index.less";
import BusinessConstant from "@/constant/BusinessConstant";
import useIdentity from "@/hooks/useIdentity";
import { Input } from "@nutui/nutui-react-taro";
import systemStore from "@/stores/SystemStore";
import ImageConstant from "@/constant/ImageConstant";
import { IconFont } from "@nutui/icons-react-taro";
import { observer } from "mobx-react-lite";

const Login = () => {
  const { userLogin, getUserInfo } = useIdentity();
  const $instance = getCurrentInstance();
  const [phone, setPhone] = useState<string>("");
  const [password, setPassword] = useState<string>("");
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
    navigateBack();
  };
  return (
    <Navbar className="login-container">
      <View className="login-bg">
        <IconFont
          name={`${ImageConstant.SERVER_ROOT}/common/home-icon.png`}
          style={{ marginTop: `${systemStore.navbarHeight - 30}px` }}
          className="home-icon"
          onClick={() => navigateTo({ url: "/pages/tabbar/index" })}
        />
        <View className="flex justify-center">
          <Image src={ImageConstant.LOGO} className="logo" mode="widthFix" />
        </View>
        <View className="text">LTS行间小筑</View>
        <View className="form-input-wrap">
          <View className="input-wrap">
            <IconFont
              name={`${ImageConstant.SERVER_ROOT}/common/phone-icon.png`}
              className="icon"
            />
            <Input
              placeholder="请输入手机号"
              value={phone}
              onChange={(val) => setPhone(val)}
              type="number"
              className="input"
            />
          </View>
          <View className="input-wrap">
            <IconFont
              name={`${ImageConstant.SERVER_ROOT}/common/password-icon.png`}
              className="icon"
            />
            <Input
              placeholder="请输入密码"
              value={password}
              onChange={(val) => setPassword(val)}
              type="password"
              className="input"
            />
          </View>
          <Button className="btn" onClick={handleLogin}>
            登录
          </Button>
        </View>
      </View>
    </Navbar>
  );
};

export default observer(Login);
