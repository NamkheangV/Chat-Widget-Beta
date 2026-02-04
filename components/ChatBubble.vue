<script setup>
defineProps<{user: string, text: string}>({})
</script>
    
<template>
  <div class="msg">
    <span class="user">{{ user }}:</span>
    <span>{{ text }}</span>
  </div>
</template>

