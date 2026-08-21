<template>
  <header class="site-header">
    <div class="header-inner">
      <NuxtLink
        to="/"
        class="brand"
        aria-label="Go to project home"
      >
        <span class="brand-dot" aria-hidden="true" />
        bellputrii-project
      </NuxtLink>

      <nav
        class="nav-links"
        aria-label="Main navigation"
      >
        <NuxtLink to="/">Home</NuxtLink>
        <NuxtLink to="/before">Before</NuxtLink>
        <NuxtLink to="/after">After</NuxtLink>
      </nav>
    </div>
  </header>
</template>
