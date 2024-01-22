import Taro from '@tarojs/taro';
import Authentication from "../constant/Authentication";

const baseurl: string = 'http://192.168.1.5:7001';

/**
 * 请求拦截器与响应拦截器
 */
Taro.addInterceptor((chain: Taro.Chain) => {
  // 请求拦截器
  Object.assign(chain.requestParams, {
    url: baseurl + chain.requestParams.url,
    timeout: 5000,
    header: {
      authorization: Taro.getStorageSync(Authentication.Token),
    },
  })

  return chain.proceed(chain.requestParams)
    .then((res: any) => { // 响应拦截器
      // 客户端与服务联系成功
      if (res.statusCode === 200) {
        if (res.header.token) {
          Taro.setStorageSync(Authentication.Token, res.header.token);
        }
        return res.data;
      }
    })
    .catch((error: any) => { // 代表与服务器联系失败
      return error;
    })
})


/**
 * Taro 发送请求
 * @param method 请求方法
 * @param url 请求地址
 * @param data 请求参数
 */
export default function <T = any>(params: {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  url: string,
  data: T
}) {
  const {url, method, data} = params;
  return Taro.request({
    url,
    method,
    data,
  })
}