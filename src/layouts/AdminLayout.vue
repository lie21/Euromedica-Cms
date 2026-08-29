<script setup>
import Header from "../components/Header.vue";
import Sidebar from "../components/Sidebar.vue";
</script>

<template>
  <body class="layout-fixed sidebar-expand-lg bg-body-tertiary">
      <div class="app-wrapper">
          <Header/>
          <Sidebar/>
          <router-view/>
      </div>
  </body>
</template>