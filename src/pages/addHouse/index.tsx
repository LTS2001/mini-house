import {useState} from 'react';
import Taro, {showToast} from '@tarojs/taro';
import {View, Text} from '@tarojs/components';
import {
  Form,
  Input,
  Radio,
  TextArea,
  Uploader,
  Button,
} from '@nutui/nutui-react-taro';
import {Checklist, Location} from '@nutui/icons-react-taro';
import TagComp from '@/components/tag';
import M from './index.module.less';
import './index.less';
import Navbar from '@/auxiliary/components/navbar';
import {HouseRequest} from "@/auxiliary/entities/HouseInfoEntity";
import HouseInfoBusiness from "@/auxiliary/business/HouseInfoBusiness";
import ImgUrl from "@/auxiliary/constant/ImgUrl";
import Authentication from "@/auxiliary/constant/Authentication";
import ResponseCode from "@/auxiliary/constant/ResponseCode";

function AddHouse() {
  // 默认值
  const defaultDeposit = '1';
  const defaultPay = '1';
  const defaultToward = '3';
  const defaultToilet = '2';
  const defaultBalcony = '2';
  const defaultKitchen = '2';
  // 地址
  const [address, setAddress] = useState('');
  // 详细地址
  const [detailAddress, setDetailAddress] = useState('');
  // 经纬度
  const [longitude, setLongitude] = useState(0);
  const [latitude, setLatitude] = useState(0);
  // 房屋图片列表
  const [houseImgList, setHouseImgList] = useState<Array<string>>([])
  /**
   * 校验成功触发的函数
   */
  const handleFinish = async (values: any = {}) => {
    const {
      houseName,
      externalRent,
      water,
      electricity,
      net,
      gas,
      deposit = defaultDeposit,
      pay = defaultPay,
      area,
      floor,
      toward = defaultToward,
      toilet = defaultToilet,
      balcony = defaultBalcony,
      kitchen = defaultKitchen,
    } = values;
    if (!houseName)
      return showToast({title: '名称不能为空！', icon: 'error'});
    if (!externalRent)
      return showToast({title: '租金不能为空！', icon: 'error'});
    if (!water || !electricity || !net || !gas)
      return showToast({title: '其他费用不能为空！', icon: 'error'});
    if (!deposit || !pay)
      return showToast({title: '付款方式不能为空！', icon: 'error'});
    if (!area || !floor)
      return showToast({title: '实体信息不能为空！', icon: 'error'});
    if (houseImgList.length === 0)
      return showToast({title: '至少上传一张图片！', icon: 'error'});
    const houseReq: HouseRequest.IHouseReq = {
      name: houseName,
      area,
      price: externalRent,
      depositNumber: deposit,
      priceNumber: pay,
      floor,
      toward,
      toilet,
      kitchen,
      balcony,
      waterFee: water,
      electricityFee: electricity,
      internetFee: net,
      fuelFee: gas,
      addressName: address,
      addressInfo: detailAddress,
      latitude,
      longitude,
      headImg: JSON.stringify(houseImgList),
    }

    try {
      await HouseInfoBusiness.addHouseInfo(houseReq);
      Taro.navigateTo({url: '/pages/tabbar/index'})
    } catch (e) {
      showToast({title: '添加失败！', icon: 'error'})
    }
  };

  /**
   *  处理地址位置选择
   */
  const handleSelectAddress = () => {
    Taro.chooseLocation({
      success(res) {
        const {address, name, latitude, longitude} = res;
        setAddress(name);
        setDetailAddress(address);
        setLongitude(longitude);
        setLatitude(latitude);
      },
      fail() {
        Taro.showToast({
          title: '位置获取失败！',
          icon: 'error',
        });
      },
    });
  };

  /**
   * 房屋图片上传成功回调
   */
  const houseImgUploadSuccess = ({responseText}) => {
    const res: any = JSON.parse(responseText.data);
    if (res.code !== ResponseCode.success) {
      showToast({title: '图片上传失败！', icon: 'error'});
      return;
    }
    showToast({title: '图片上传成功！', icon: 'success'});
    setHouseImgList(prevItem => [...prevItem, res.data])
  }

  /**
   * 房屋图片上传失败回调
   */
  const houseImgUploadFail = () => {
    showToast({title: '图片上传失败！', icon: 'error'})
  }

  return (
    <Navbar
      className='add-house-container'
      title='添加房屋'
      mode='back'
      bgColor='var(--mini-first)'
      color='var(--font-second)'
    >
      <Form
        labelPosition='right'
        onFinish={handleFinish}
        footer={
          <View className='add-house-btn-group'>
            <Button formType='submit' type='info' className='release-btn'>
              发布
            </Button>
            <Button formType='submit' type='primary' className='submit-btn'>
              提交
            </Button>
          </View>
        }
        className={M['form-wrap']}
      >
        <View className='form-item'>
          <Text className='input-text'>名称：</Text>
          <View className='input-wrap'>
            <Form.Item name='houseName'>
              <Input placeholder='请输入'/>
            </Form.Item>
          </View>
        </View>

        <View className='form-item'>
          <Text className='input-text'>租金：</Text>
          <View className='input-wrap'>
            <TagComp content='￥' bgColor='var(--mini-first)'/>
            <Form.Item name='externalRent'>
              <Input placeholder='请输入' type='number'/>
            </Form.Item>
          </View>
        </View>

        <View className='form-item'>
          <Text className='input-text'>图片：</Text>
          <Form.Item name='houseImg'>
            <Uploader
              url={ImgUrl.houseImgUrl}
              maxCount={6}
              multiple={true}
              defaultValue={[]}
              headers={{authorization: Taro.getStorageSync(Authentication.Token)}}
              onSuccess={houseImgUploadSuccess}
              onFailure={houseImgUploadFail}
            />
          </Form.Item>
        </View>
        {/* 其他费用 */}
        <View className='little-title'>其他费用：</View>
        <View className={`flex ${M['addHouse-little-wrap']}`}>
          <View className='form-item'>
            <View className='input-wrap'>
              <TagComp content='水' bgColor='var(--mini-first)'/>
              <Form.Item name='water' className='flex-1'>
                <Input type='number' placeholder=' ' align='right'/>
              </Form.Item>
              <Text className='input-unit-text'>元/吨</Text>
            </View>
          </View>

          <View className='form-item'>
            <View className='input-wrap'>
              <TagComp content='电' bgColor='var(--mini-third)'/>
              <Form.Item name='electricity' className='flex-1'>
                <Input type='number' placeholder=' ' align='right'/>
              </Form.Item>
              <Text className='input-unit-text'>元/度</Text>
            </View>
          </View>
        </View>
        <View className={`flex ${M['addHouse-little-wrap']}`}>
          <View className='form-item'>
            <View className='input-wrap'>
              <TagComp content='网' bgColor='var(--mini-fourth)'/>
              <Form.Item name='net' className='flex-1'>
                <Input type='number' placeholder=' ' align='right'/>
              </Form.Item>
              <Text className='input-unit-text'>元/年</Text>
            </View>
          </View>

          <View className='form-item'>
            <View className='input-wrap'>
              <TagComp content='气' bgColor='var(--mini-fifth)'/>
              <Form.Item name='gas' className='flex-1'>
                <Input type='number' placeholder=' ' align='right'/>
              </Form.Item>
              <Text className='input-unit-text'>元/月</Text>
            </View>
          </View>
        </View>
        {/* 付款方式 */}
        <View className='little-title'>付款方式：</View>
        <View className={`flex ${M['addHouse-little-wrap']}`}>
          <View className='form-item'>
            <View className='input-wrap'>
              <Text className='text-light-grey'>押：</Text>
              <Form.Item name='deposit' className='flex-1'>
                <Input
                  type='number'
                  placeholder=' '
                  align='right'
                  defaultValue={defaultDeposit}
                />
              </Form.Item>
              <TagComp
                content='月'
                bgColor='var(--mini-first)'
                style={{margin: '0 0 0 4px'}}
              />
            </View>
          </View>
          <View className='form-item'>
            <View className='input-wrap'>
              <Text className='text-light-grey'>付：</Text>
              <Form.Item name='pay' className='flex-1'>
                <Input
                  type='number'
                  placeholder=' '
                  align='right'
                  defaultValue={defaultPay}
                />
              </Form.Item>
              <TagComp
                content='月'
                bgColor='var(--mini-third)'
                style={{margin: '0 0 0 4px'}}
              />
            </View>
          </View>
        </View>
        {/* 实体信息 */}
        <View className='little-title'>实体信息：</View>
        <View className={`flex ${M['addHouse-little-wrap']}`}>
          <View className=' form-item'>
            <View className='input-wrap'>
              <Text className='text-light-grey'>面积：</Text>
              <Form.Item name='area' className='flex-1'>
                <Input type='number' placeholder=' ' align='right'/>
              </Form.Item>
              <TagComp
                content='方'
                bgColor='var(--mini-first)'
                style={{margin: '0 0 0 4px'}}
              />
            </View>
          </View>
          <View className='form-item'>
            <View className='input-wrap'>
              <Text className='text-light-grey'>楼层：</Text>
              <Form.Item name='floor' className='flex-1'>
                <Input type='number' placeholder=' ' align='right'/>
              </Form.Item>
              <TagComp
                content='层'
                bgColor='var(--mini-third)'
                style={{margin: '0 0 0 4px'}}
              />
            </View>
          </View>
        </View>
        <View className='form-item'>
          <Text className='input-text'>朝向：</Text>
          <Form.Item name='toward'>
            <Radio.Group direction='horizontal' defaultValue={defaultToward}>
              <Radio value='1' activeIcon={<Checklist/>}>
                东
              </Radio>
              <Radio value='2' activeIcon={<Checklist/>}>
                西
              </Radio>
              <Radio value='3' activeIcon={<Checklist/>}>
                南
              </Radio>
              <Radio value='4' activeIcon={<Checklist/>}>
                北
              </Radio>
            </Radio.Group>
          </Form.Item>
        </View>
        <View className='form-item'>
          <Text className='input-text'>卫生间：</Text>
          <Form.Item name='toilet'>
            <Radio.Group direction='horizontal' defaultValue={defaultToilet}>
              <Radio value='1' activeIcon={<Checklist/>}>
                没有
              </Radio>
              <Radio value='2' activeIcon={<Checklist/>}>
                独立
              </Radio>
              <Radio value='3' activeIcon={<Checklist/>}>
                公用
              </Radio>
            </Radio.Group>
          </Form.Item>
        </View>
        <View className='form-item'>
          <Text className='input-text'>厨房：</Text>
          <Form.Item name='kitchen'>
            <Radio.Group direction='horizontal' defaultValue={defaultKitchen}>
              <Radio value='1' activeIcon={<Checklist/>}>
                没有
              </Radio>
              <Radio value='2' activeIcon={<Checklist/>}>
                独立
              </Radio>
              <Radio value='3' activeIcon={<Checklist/>}>
                公用
              </Radio>
            </Radio.Group>
          </Form.Item>
        </View>
        <View className='form-item'>
          <Text className='input-text'>阳台：</Text>
          <Form.Item name='balcony'>
            <Radio.Group direction='horizontal' defaultValue={defaultBalcony}>
              <Radio value='1' activeIcon={<Checklist/>}>
                有
              </Radio>
              <Radio value='2' activeIcon={<Checklist/>}>
                无
              </Radio>
            </Radio.Group>
          </Form.Item>
        </View>
        <View className='form-item address-wrap'>
          <Text className='input-text'>地址：</Text>
          <Input
            placeholder=' '
            value={address}
            onFocus={handleSelectAddress}
          />
          <Location
            color='var(--font-fourth)'
            onClick={handleSelectAddress}
            style={{padding: '0 16px'}}
          />
        </View>
        <View className='form-item address-wrap'>
          <Text className='input-text'>详细地址：</Text>
          <Input
            name='detailAddress'
            placeholder=' '
            value={detailAddress}
            onChange={(val) => setDetailAddress(val)}
          />
        </View>
        <View className='form-item'>
          <Text className='input-text'>备注：</Text>
          <Form.Item name='notes'>
            <TextArea showCount maxLength={200} className='text-area'/>
          </Form.Item>
        </View>
      </Form>
    </Navbar>
  );
}

export default AddHouse;
