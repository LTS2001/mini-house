// import { Text, View } from '@tarojs/components';
// import Navbar from '@/auxiliary/components/Navbar';
// import { TextArea, Uploader } from '@nutui/nutui-react-taro';
// import { useState } from 'react';
// import './index.less';
// import ButtonComp from '@/components/Button';
// import ImageConstant from '@/auxiliary/constant/ImageConstant';
// import { navigateBack, showToast } from '@tarojs/taro';
// import authenticateStore from '@/stores/AuthenticateStore';
// import CodeConstant from '@/auxiliary/constant/CodeConstant';
// import HouseReportBusiness from '@/auxiliary/business/HouseReportBusiness';
// import leaseStore from '@/stores/LeaseStore';
//
// const Complaint = () => {
//   const [reason, setReason] = useState('');
//   const [imgList, setImgList] = useState<Array<string>>([]);
//   const [videoList, setVideoList] = useState<Array<string>>([]);
//
//   /**
//    * 投诉图片上传成功回调
//    */
//   const maintenanceImgUploadSuccess = ({responseText}) => {
//     const res: any = JSON.parse(responseText.data);
//     if (res.code !== CodeConstant.SUCCESS) {
//       showToast({title: '图片上传失败！', icon: 'error'});
//       return;
//     }
//     showToast({title: '图片上传成功！', icon: 'success'});
//     setImgList(imgList => [...imgList, res.data]);
//   };
//
//   /**
//    * 投诉视频上传成功回调
//    */
//   const maintenanceVideoUploadSuccess = ({responseText}) => {
//     const res: any = JSON.parse(responseText.data);
//     if (res.code !== CodeConstant.SUCCESS) {
//       showToast({title: '视频上传失败！', icon: 'error'});
//       return;
//     }
//     showToast({title: '视频上传成功！', icon: 'success'});
//     setVideoList(imgList => [...imgList, res.data]);
//   };
//
//   /**
//    * 提交投诉请求
//    */
//   const submitMaintenance = async () => {
//     if (!reason) {
//       showToast({
//         title: '问题描述不允许为空！',
//         icon: 'error'
//       });
//     }
//     await HouseReportBusiness.addMaintenance({
//       title: reason,
//       images: JSON.stringify(imgList),
//       video: JSON.stringify(videoList),
//       houseId: leaseStore.currentLeaseHouse.houseId,
//     });
//     showToast({
//       title: '提交成功',
//       icon: 'success'
//     });
//     navigateBack();
//   };
//
//   return (
//     <Navbar
//       mode='back'
//       title='房屋报修'
//       bgColor='var(--mini-first)'
//       color='var(--font-second)'
//     >
//       <View className='report-container'>
//         <View className='reason-text-wrap'>
//           <Text style={ {whiteSpace: 'nowrap'} }>问题描述：</Text>
//           <TextArea
//             className='reason-textarea'
//             value={ reason }
//             onChange={ (val) => setReason(val) }
//             showCount
//             placeholder='请输入遇到的问题'
//           />
//         </View>
//         <View className='reason-img-wrap'>
//           <Text>问题图片：</Text>
//           <Uploader
//             maxCount={ 4 }
//             multiple={ true }
//             url={ ImageConstant.MAINTENANCE_IMG_VIDEO }
//             headers={ {authorization: authenticateStore.token} }
//             onSuccess={ maintenanceImgUploadSuccess }
//           />
//         </View>
//         <View className='reason-video-wrap'>
//           <Text>问题视频：</Text>
//           <Uploader
//             sourceType={ ['camera'] }
//             maxDuration={ 5 }
//             url={ ImageConstant.MAINTENANCE_IMG_VIDEO }
//             previewUrl={ `${ ImageConstant.SERVER_ROOT }/video.png` }
//             headers={ {authorization: authenticateStore.token} }
//             onSuccess={ maintenanceVideoUploadSuccess }
//           />
//         </View>
//         <ButtonComp
//           title='提交'
//           bgColor='var(--mini-first)'
//           className='submit-btn'
//           size='large'
//           onClick={ submitMaintenance }
//         />
//       </View>
//     </Navbar>
//   );
// };
//
// export default Complaint;