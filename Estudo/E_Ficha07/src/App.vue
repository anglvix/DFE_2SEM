<template>
  <header>
    <div class="wrapper">
      <nav>
        <RouterLink to="/">Inicio</RouterLink><br>
        <RouterLink to="/contatos">Contatos</RouterLink><br>
        <RouterLink to="/workshops">Workshops</RouterLink><br>
      </nav>
    </div>
  </header>

  <RouterView />
</template>