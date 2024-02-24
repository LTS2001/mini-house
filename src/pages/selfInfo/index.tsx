import Navbar from '@/auxiliary/components/navbar';
import Taro, { showToast, useDidShow } from '@tarojs/taro';
import UserLandlordBusiness from '@/auxiliary/business/UserLandlordBusiness';
import { Image, Text, View } from '@tarojs/components';
import arrowImg from '@/static/images/icon/arrow-right.png';
import './index.less';
import { useState } from 'react';
import { UserLandlordEntity } from '@/auxiliary/entities/UserLandlordEntity';
import ImgUrl from '@/auxiliary/constant/ImgUrl';
import { CommonUtil } from '@/auxiliary/utils/CommonUtil';
import { Form, ImagePreview, Input, Popup, Uploader } from '@nutui/nutui-react-taro';
import Authentication from '@/auxiliary/constant/Authentication';
import ResponseCode from '@/auxiliary/constant/ResponseCode';

export default function selfInfo() {
  // 用户信息
  const [user, setUser] = useState<UserLandlordEntity.IUserLandlord>({
    id: 0,
    name: '',
    phone: '',
    headImg: '',
  });
  // 用户头像预览
  const [imagePreview, setImagePreview] = useState(false);
  // 修改名字popup
  const [modifyNameVisible, setModifyNameVisible] = useState(false);
  // form表单实例
  const [form] = Form.useForm();

  /**
   * 获取用户信息
   */
  const getUserInfo = async () => {
    // 获取用户信息
    try {
      const res: any = await UserLandlordBusiness.getUserLandlord();
      setUser(res);
    } catch (e) {
    }
  };

  useDidShow(getUserInfo);

  /**
   * 获取状态标签的背景色
   */
  const getStatusBgColor = (status: number) => {
    switch (status) {
      case 1:
        return 'normal';
      case 2:
        return 'stop-using';
      case 3:
        return 'delete';
    }
  };

  /**
   * 上传头像成功回调
   */
  const headImgUploadSuccess = ({responseText}) => {
    const res = JSON.parse(responseText.data);
    if (res.code !== ResponseCode.success) {
      showToast({title: '头像上传失败！', icon: 'error'});
      return;
    }
    showToast({title: '头像上传成功！', icon: 'success'});
    // 发送请求获取用户信息
    getUserInfo();
  };

  /**
   * 上传头像失败回调
   */
  const headImgUploadFail = () => {
    showToast({title: '头像上传失败！', icon: 'error'});
  };

  /**
   * 处理确定修改名字
   */
  const handleConfirm = async () => {
    let updateUserData: { name?: string };
    try {
      updateUserData = form.getFieldsValue(true);
    } catch (_) {
      showToast({title: '保存成功', icon: 'success'});
      setModifyNameVisible(false);
      return;
    }

    try {
      const res: any = await UserLandlordBusiness.updateUserLandlord(updateUserData);
      setUser({
        ...user,
        name: res.name,
        updatedAt: res.updatedAt,
      });
      setModifyNameVisible(false);
      showToast({title: '保存成功', icon: 'success'});
    } catch (e) {
      console.error(e.message);
    }
  };

  return (
    <Navbar
      mode='back'
      title='个人中心'
      bgColor='var(--mini-first)'
      color='var(--font-second)'
      className='self-info-container'
    >
      <View className='show-wrap'>
        <View className='info-item header-img-item'>
          <Uploader
            url={ ImgUrl.headImgUrl }
            maxCount={ 1 }
            headers={ {authorization: Taro.getStorageSync(Authentication.Token)} }
            onSuccess={ headImgUploadSuccess }
            onFailure={ headImgUploadFail }
            className='uploader-wrap'
          >
            <Text className='text'>头像</Text>
            <Image
              src={ user?.headImg ? `${ ImgUrl.serverRoot }/${ user?.headImg }` : '' }
              onTap={ () => setImagePreview(true) }
              className='header-img'
            />
            <Image src={ arrowImg } className='arrow-icon'/>
          </Uploader>
        </View>
        <View className='info-item' onTap={ () => setModifyNameVisible(true) }>
          <Text className='text'>名字</Text>
          <Text className='item-content'>{ user?.name }</Text>
          <Image src={ arrowImg } className='arrow-icon'/>
        </View>
        <View className='info-item'>
          <Text className='text'>手机号</Text>
          <Text className='item-content'>{ user?.phone }</Text>
          <Image src={ arrowImg } className='arrow-icon'/>
        </View>
      </View>
      <View className='info-wrap'>
        <View className='info-item'>
          <Text className='text'>状态</Text>
          <View className='item-content'>
            <View className={ `status-tag ${ getStatusBgColor(user?.status!) }` }>正常</View>
          </View>
        </View>
        <View className='info-item'>
          <Text className='text'>注册时间</Text>
          <Text className='item-content'>{ CommonUtil.formatUtcTime(user?.createdAt) }</Text>
        </View>
        <View className='info-item'>
          <Text className='text'>最近修改时间</Text>
          <Text className='item-content'>{ CommonUtil.formatUtcTime(user?.updatedAt) }</Text>
        </View>
      </View>
      <ImagePreview
        images={ [{src: `${ ImgUrl.serverRoot }/${ user?.headImg }`}] }
        visible={ imagePreview }
        onClose={ () => setImagePreview(false) }
      />
      <Popup
        visible={ modifyNameVisible }
        onClose={ () => setModifyNameVisible(false) }
        position='bottom'
        className='modify-name-popup-container'
      >
        <View className='head-wrap'>
          <View className='cancel' onTap={ () => setModifyNameVisible(false) }>取消</View>
          <View className='title font-bold'>更改名字</View>
          <View className='confirm' onTap={ handleConfirm }>确定</View>
        </View>
        <Form form={ form }>
          <Form.Item name='name' initialValue={ user.name }>
            <Input placeholder='请输入你的名字' type='text'></Input>
          </Form.Item>
        </Form>
        <View className='explain'>好的名字可以让你的租客更容易记住你。</View>
      </Popup>
    </Navbar>
  );
}