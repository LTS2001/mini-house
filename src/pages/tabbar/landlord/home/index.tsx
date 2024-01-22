import { useEffect, useState } from "react";
import { Image, Text, View } from "@tarojs/components";
import Forbid from "@/static/images/icon/forbid.png";
import Navbar from "@/auxiliary/components/navbar";
import "./index.less";
import Taro from "@tarojs/taro";
import Authentication from "@/auxiliary/constant/Authentication";

function Home() {
  // 是否登录
  const [isLogin, setIsLogin] = useState(false);

  useEffect(() => {
    const loginState = Taro.getStorageSync(Authentication.isLogin);
    setIsLogin(loginState ? true : false);
  }, []);

  /**
   * 添加一个房子
   */
  const addHouse = () => {
    Taro.navigateTo({
      url: "/pages/addHouse/index",
    });
  };

  return (
    <Navbar>
      <View className='home-container'>
        <View className='no-login-wrap'>
          <Image src={Forbid} className='forbid-icon' />
          <Text className='text'>
            {isLogin ? "暂无住房，点击右下角新增一个吧" : "请登陆后查看"}
          </Text>
        </View>
        {isLogin ? (
          <View className='add-home' onClick={addHouse}>
            +
          </View>
        ) : null}
      </View>
    </Navbar>
  );
}

export default Home;
