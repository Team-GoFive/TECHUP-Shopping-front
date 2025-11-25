import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios';
import { App } from 'vue';
import { useTokenStore } from '@/store/auth';
import { useLoadingStore } from '@/store/loading';
import router from '@/router/router';

const instance: AxiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_API_PROTOCOL}://${import.meta.env.VITE_API_HOST}${import.meta.env.VITE_API_PORT ? `:${import.meta.env.VITE_API_PORT}` : ''}`,
  timeout: 10000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  }
});

// 배포환경에서 포트 제외
if (import.meta.env.VITE_USER_NODE_ENV === 'prod') {
  instance.defaults.baseURL = `${import.meta.env.VITE_API_PROTOCOL}://${import.meta.env.VITE_API_HOST}`;
}

export const axiosPlugin = {
  install(app: App) {
    const authStore = useTokenStore();
    const loadingStore = useLoadingStore();

    instance.interceptors.request.use(
      (config: AxiosRequestConfig) => {
        console.log(`Request: ${config.url}, ${JSON.stringify(config.params)}`);
        if (config.method !== 'get') {
          loadingStore.setLoading(true);
        }

        const token = authStore.getToken();
        if (token) {
          config.headers = {
            ...config.headers,
            Authorization: token
          };
        }

        return config;
      },
      (error: AxiosError) => {
        loadingStore.setLoading(false);
        return Promise.reject(error);
      }
    );
    
    instance.interceptors.response.use(
      (response) => {
        loadingStore.setLoading(false);

        const { code, message, data } = response.data ?? {};

        if (code > 1) {
          const err = new Error(message ?? '알 수 없는 에러가 발생하였습니다.');
          (err as any).response = response;
          return Promise.reject(err);
        }

        return data;
      },
      (error: AxiosError) => {
        loadingStore.setLoading(false);

        const { response } = error;

        if (!response) {
          router.replace({ name: 'Login' });
          return Promise.reject(new Error('현재 서버 상태가 정상적이지 않습니다. 잠시후 다시 시도하세요.'));
        }

        if (!response.data) return Promise.reject(error);

        const { code, message } = response.data as any;

        const err = new Error(message || '알 수 없는 에러가 발생하였습니다.') as any;
        err.code = code;

        if (response.status === 401) {
          if (code === 4000) {
            router.replace({ name: 'Login' });
          }
        } else if (response.status === 500) {
          router.replace({ name: 'InternalServer' });
        }

        return Promise.reject(err);
      }
    );
    app.config.globalProperties.$axios = instance;
  }
};

export const $axios = instance;
