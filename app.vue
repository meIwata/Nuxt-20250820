<template>
  <div class="container mx-auto p-4">
    <nav class="flex justify-center space-x-4 mb-4">
      <NuxtLink to="/todos" class="text-blue-500 hover:underline">所有待辦事項</NuxtLink>
      <NuxtLink to="/todos/finished" class="text-blue-500 hover:underline">已完成事項</NuxtLink>
    </nav>
    <NuxtPage />
  </div>
</template>

<style>
/* You can add global styles here if needed */
</style>
