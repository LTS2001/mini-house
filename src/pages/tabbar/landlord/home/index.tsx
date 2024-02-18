import {useEffect, useState} from "react";
import {Image, Text, View} from "@tarojs/components";
import Forbid from "@/static/images/icon/forbid.png";
import Navbar from "@/auxiliary/components/navbar";
import "./index.less";
import Taro, {useDidShow} from "@tarojs/taro";
import Authentication from "@/auxiliary/constant/Authentication";
import HouseInfoBusiness from "@/auxiliary/business/HouseInfoBusiness";
import TagComp from "@/components/tag";
import {CommonUtil} from "@/auxiliary/utils/CommonUtil";
import ButtonComp from "@/components/button";
import ImgUrl from "@/auxiliary/constant/ImgUrl";

function Home() {
  // 是否登录
  const [isLogin, setIsLogin] = useState(false);

  // 房屋信息
  const [houseList, setHouseList] = useState<Array<any>>([]);

  /**
   * 获取房屋信息
   */
  const getHouseInfo = async () => {
    if (!isLogin) return;
    // 获取房屋信息
    try {
      const res: any = await HouseInfoBusiness.getHouseInfo();
      setHouseList(res);
    } catch (_) {
    }
  }
  // 登录成功后获取房屋信息
  useEffect(() => {
    getHouseInfo();
  }, [isLogin]);

  useEffect(() => {
    const loginState = Taro.getStorageSync(Authentication.isLogin);
    setIsLogin(!!loginState);
  }, []);

  // 从添加房屋页面跳转过来时获取房屋
  useDidShow(getHouseInfo)

  /**
   * 添加一个房子
   */
  const addHouse = () => {
    Taro.navigateTo({
      url: "/pages/addHouse/index",
    });
  };

  /**
   * 处理编辑逻辑
   * @param houseInfo 房屋信息
   */
  const toEditor = (houseInfo: any) => {
    console.log(houseInfo)
  }

  return (
    <Navbar mode='home' title='全部房屋' bgColor='var(--mini-first)' color='var(--font-second)'>
      <View className='home-container'>
        {
          houseList.length
            ? (
              <View className='house-list-container'>
                {
                  houseList.map((item, idx) => {
                    return (
                      <View className='house-card' key={idx}>
                        <View className='house-name'>{item.name}</View>
                        <View className='house-content'>
                          <View className='img-wrap'>
                            <Image src={`${ImgUrl.serverRoot}/${JSON.parse(item.headImg)[0]}`} mode='widthFix'/>
                          </View>
                          <View className='info-wrap'>
                            <View className='info-item'>
                              <Text className='label'>状态：</Text>
                              <TagComp content='待租' bgColor='var(--mini-fifth)'/>
                              <TagComp content='未发布' bgColor='var(--mini-fifth)'/>
                            </View>
                            <View className='info-item'>
                              <Text className='label'>租金：</Text>
                              <Text className='price font-bold'>￥{item.price}</Text>
                            </View>
                            <View className='info-item'>
                              <Text className='label'>创建时间：</Text>
                              <Text>{CommonUtil.formatUtcTime(item.createdAt)}</Text>
                            </View>
                            <View className='info-item'>
                              <Text className='label'>地址：</Text>
                              <Text
                                className='info-address'>
                                {`${item.provinceName}${item.cityName}${item.areaName}${item.addressName}`}
                              </Text>
                            </View>
                          </View>
                        </View>
                        <View className='btn-group'>
                          <ButtonComp title='查看'/>
                          <ButtonComp title='编辑' bgColor='var(--mini-third)' onClick={() => toEditor(item)}/>
                          <ButtonComp title='删除' bgColor='var(--mini-fifth)'/>
                        </View>
                      </View>
                    )
                  })
                }
              </View>
            )
            : (
              <View className='no-login-wrap'>
                <Image src={Forbid} className='forbid-icon'/>
                <Text className='text'>
                  {isLogin ? "暂无住房，点击右下角新增一个吧" : "请登陆后查看"}
                </Text>
              </View>)
        }
        {
          isLogin ? (
            <View className='add-home' onClick={addHouse}>
              +
            </View>
          ) : null
        }
      </View>
    </Navbar>
  )
    ;
}

export default Home;
