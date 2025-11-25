export const useTokenStore = defineStore(
  'auth',
  () => {
    const token = ref(null);

    function setToken(val) {
      token.value = val;
    }

    function reset() {
      token.value = null;
    }

    const isNullable = computed(() => token.value === null);

    return { token, setToken, reset, isNullable };
  },
  { persist: true }
);
