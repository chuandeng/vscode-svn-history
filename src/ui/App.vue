<script lang="ts">
	import { defineComponent } from 'vue';
	export default defineComponent({
		name: 'App',
	});
</script>
<template>
  <a-config-provider
    :theme="{
      token: {
        colorPrimary: '#0d99ff',
        fontSize: 11,
      },
    }"
  >
   <div>this is demo</div>
  </a-config-provider>
</template>

<style scoped></style>
