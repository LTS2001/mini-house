import { delHouseApi } from '@/api';
import { againGetLandlordHouseList } from '@/business';
import { Alter, Button, Empty, HouseCard, Navbar, Tag } from '@/components';
import { HouseToStatusMap } from '@/constants';
import { HouseEntity } from '@/entities';
import { authStore, houseStore, systemStore, userStore } from '@/stores';
import { View } from '@tarojs/components';
import Taro, { showToast } from '@tarojs/taro';
import { observer } from 'mobx-react-lite';
import { useEffect, useState } from 'react';

function Home() {
  const { landlordHouseList, setEditorCurrentHouse } = houseStore;
  const { isLogin } = authStore;
  const { user } = userStore;
  // 删除房屋提示框
  const [delHouseAlterVisible, setDelHouseAlterVisible] = useState(false);
  const [chooseHouse, setChooseHouse] = useState<HouseEntity.IResultHouse>();
  // 登录成功后获取房屋信息
  useEffect(() => {
    againGetLandlordHouseList();
  }, [isLogin, user]);

  /**
   * 添加一个房子
   */
  const addHouse = () => {
    Taro.navigateTo({
      url: '/pages/enterHouse/index',
    });
  };

  /**
   * 处理编辑逻辑
   * @param houseInfo 房屋信息
   */
  const toEditor = (houseInfo: HouseEntity.IResultHouse) => {
    Taro.navigateTo({
      url: '/pages/enterHouse/index',
    });
    // 将当前点击编辑的房屋信息存入store里面
    setEditorCurrentHouse(houseInfo);
  };

  /**
   * 关闭删除房屋提示
   */
  const closeDelAlter = () => {
    setDelHouseAlterVisible(false);
  };

  /**
   * 打开删除房屋提示
   */
  const openDelAlter = (house: HouseEntity.IResultHouse) => {
    setChooseHouse(house);
    setDelHouseAlterVisible(true);
  };

  /**
   * 确认删除房屋
   */
  const confirmDelHouse = async () => {
    if (chooseHouse?.status === HouseToStatusMap.release) {
      closeDelAlter();
      showToast({
        title: '该房屋处于出租状态！',
        icon: 'error',
      });
      return;
    }
    await delHouseApi(chooseHouse?.houseId!);
    againGetLandlordHouseList();
    closeDelAlter();
    showToast({
      title: '删除成功！',
      icon: 'success',
    });
  };

  /**
   * 查看当前房屋详情信息
   * @param houses 当前房屋信息
   */
  const toHouseInfo = (houses: HouseEntity.IResultHouse) => {
    Taro.navigateTo({
      url: '/pages/landlordLookHouse/index',
    });
    // 将当前点击编辑的房屋信息存入store里面
    setEditorCurrentHouse(houses);
  };

  return (
    <Navbar mode='home' title='全部房屋'>
      <View
        style={{ height: systemStore.haveNavbarHaveTabbarHeight }}
        className='p-2 overflow-scroll'
      >
        {landlordHouseList?.length && isLogin ? (
          landlordHouseList.map(
            (item: HouseEntity.IResultHouse, idx: number) => {
              const { notLeaseNotReleased, notLeaseReleased, release } =
                HouseToStatusMap;
              // 已发布未租
              const publish = item.status == notLeaseReleased;
              // 待租
              const forRent = item.status == notLeaseNotReleased || publish;
              // 已租
              const rented = item.status == release;
              return (
                <HouseCard
                  key={idx}
                  houseName={item.name}
                  isShowLandlord={false}
                  houseImg={JSON.parse(item.houseImg)[0]}
                  isStatusSlot={true}
                  StatusSlotComponent={
                    <>
                      <Tag
                        content={forRent ? '待租' : rented ? '已租' : '删除'}
                        bgColor={
                          forRent
                            ? 'var(--mini-third)'
                            : rented
                            ? 'var(--mini-first)'
                            : 'var(--mini-fifth)'
                        }
                      />
                      <Tag
                        content={rented || publish ? '已发布' : '未发布'}
                        bgColor={
                          rented || publish
                            ? 'var(--mini-first)'
                            : 'var(--mini-third)'
                        }
                      />
                    </>
                  }
                  housePrice={item.price}
                  dateText='创建时间：'
                  date={item.createdAt}
                  address={`${item.provinceName}${item.cityName}${item.areaName}${item.addressName}`}
                  isFooterSlot={true}
                  FooterSlotComponent={
                    <View className='flex justify-start gap-4 items-center mt-3'>
                      <Button
                        title='查看'
                        size='small'
                        bgColor='var(--mini-third)'
                        onClick={() => toHouseInfo(item)}
                      />
                      <Button
                        size='small'
                        title='编辑'
                        onClick={() => toEditor(item)}
                      />
                      <Button
                        title='删除'
                        size='small'
                        bgColor='var(--mini-fifth)'
                        onClick={() => openDelAlter(item)}
                      />
                    </View>
                  }
                />
              );
            }
          )
        ) : (
          <Empty
            text={isLogin ? '暂无房屋，点击右下角新增一个吧' : '请登陆后查看'}
          />
        )}
        {isLogin ? (
          <View
            className='fixed bottom-32 right-12 rounded-full w-12 h-12 bg-mini-first text-font-second text-3xl flex justify-center items-center'
            onClick={addHouse}
          >
            +
          </View>
        ) : null}
      </View>
      <Alter
        visible={delHouseAlterVisible}
        onClose={closeDelAlter}
        onConfirm={confirmDelHouse}
        content='你确定要删除该房屋吗？'
      />
    </Navbar>
  );
}

export default observer(Home);
