<script setup>
import { ref } from 'vue'
import logoDesktop from '@/assets/images/logos/green-homes-icon.png'
import logoMobile from '@/assets/images/logos/green-homes-icon-mobile.png'

const isMenuOpen = ref(false)

const toggleMenu = function () {
  isMenuOpen.value = !isMenuOpen.value
}
const closeMenu = function () {
  isMenuOpen.value = false
}

const handleNavClick = function (event) {
  if (event.target instanceof Element && event.target.closest('a')) {
    closeMenu()
  }
}
</script>

<template>
  <nav
    class="fixed top-0 z-2 bg-white/90 backdrop-blur border-b border-gray-200 w-full"
    @click="handleNavClick"
  >
    <div class="grid grid-cols-[1fr_auto_1fr] items-center">
      <router-link :to="{ name: 'Home' }"
        ><picture>
          <source :srcset="logoDesktop" media="(min-width: 640px)" />
          <img
            :src="logoMobile"
            alt="Logo Green Homes, ir al inicio"
            class="w-auto h-10"
          />
        </picture>
      </router-link>
      <router-link :to="{ name: 'Productos' }"
        ><button
          class="products bg-green-500 text-white border-0 rounded-[5px] py-1 px-3"
        >
          Ver productos
        </button></router-link
      >
      <button
        class="toggle justify-self-end relative h-fit w-fit bg-transparent border-0 cursor-pointer flex flex-col justify-center items-center gap-1.25 z-1"
        aria-label="Abrir menu"
        :aria-expanded="isMenuOpen"
        @click="toggleMenu"
        :class="{ active: isMenuOpen }"
      >
        <span class="bg-neutral-600"></span>
        <span class="bg-neutral-600"></span>
        <span class="bg-neutral-600"></span>
      </button>
      <div
        class="menu fixed top-0 left-0 w-full h-screen sm:h-auto bg-gray-50"
        :class="{ active: isMenuOpen }"
      >
        <ul
          class="flex flex-col w-full h-2/3 sm:h-auto px-18 py-12 lg:px-20 lg:py-16 gap-8 sm:gap-4 lg:gap-5 items-center sm:items-start justify-center text-center list-none uppercase text-gray-500"
        >
          <li class="flex items-center w-fit hover:text-gray-700">
            <router-link
              class="flex flex-row gap-3 text-lg items-center"
              :to="{ name: 'Home' }"
            >
              <span class="w-6 hidden sm:block"></span>
              <p class="w-fit">Inicio</p>
            </router-link>
          </li>
          <li class="flex items-center w-fit hover:text-gray-700">
            <router-link
              class="flex flex-row gap-3 text-lg items-center"
              :to="{ name: 'Certificacion' }"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                class="h-6 -scale-x-100 hidden sm:block"
                aria-hidden="true"
              >
                <path
                  d="M19.1835 7.80516L16.2188 4.83755C14.1921 2.8089 13.1788 1.79457 12.0904 2.03468C11.0021 2.2748 10.5086 3.62155 9.5217 6.31506L8.85373 8.1381C8.59063 8.85617 8.45908 9.2152 8.22239 9.49292C8.11619 9.61754 7.99536 9.72887 7.86251 9.82451C7.56644 10.0377 7.19811 10.1392 6.46145 10.3423C4.80107 10.8 3.97088 11.0289 3.65804 11.5721C3.5228 11.8069 3.45242 12.0735 3.45413 12.3446C3.45809 12.9715 4.06698 13.581 5.28476 14.8L6.69935 16.2163L2.22345 20.6964C1.92552 20.9946 1.92552 21.4782 2.22345 21.7764C2.52138 22.0746 3.00443 22.0746 3.30236 21.7764L7.77841 17.2961L9.24441 18.7635C10.4699 19.9902 11.0827 20.6036 11.7134 20.6045C11.9792 20.6049 12.2404 20.5358 12.4713 20.4041C13.0192 20.0914 13.2493 19.2551 13.7095 17.5825C13.9119 16.8472 14.013 16.4795 14.2254 16.1835C14.3184 16.054 14.4262 15.9358 14.5468 15.8314C14.8221 15.593 15.1788 15.459 15.8922 15.191L17.7362 14.4981C20.4 13.4973 21.7319 12.9969 21.9667 11.9115C22.2014 10.826 21.1954 9.81905 19.1835 7.80516Z"
                  fill="currentColor"
                />
              </svg>
              <p class="w-fit">Proceso de certificación</p>
            </router-link>
          </li>
          <li class="item flex flex-row w-fit hover:text-gray-700">
            <router-link
              class="flex flex-row gap-3 text-lg items-center"
              to="/productos"
            >
              <svg viewBox="0 0 24 24" class="h-6 hidden sm:block">
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M10 0.5C4.75329 0.5 0.5 4.75329 0.5 10C0.5 15.2467 4.75329 19.5 10 19.5C12.082 19.5 14.0076 18.8302 15.5731 17.6944L20.2929 22.4142C20.6834 22.8047 21.3166 22.8047 21.7071 22.4142L22.4142 21.7071C22.8047 21.3166 22.8047 20.6834 22.4142 20.2929L17.6944 15.5731C18.8302 14.0076 19.5 12.082 19.5 10C19.5 4.75329 15.2467 0.5 10 0.5ZM3.5 10C3.5 6.41015 6.41015 3.5 10 3.5C13.5899 3.5 16.5 6.41015 16.5 10C16.5 13.5899 13.5899 16.5 10 16.5C6.41015 16.5 3.5 13.5899 3.5 10Z"
                  fill="currentColor"
                />
              </svg>
              <p class="w-fit">Productos calificados</p>
            </router-link>
          </li>
          <li class="item flex flex-row w-fit hover:text-gray-700">
            <router-link
              class="flex flex-row gap-3 text-lg items-center"
              :to="{ name: 'Recursos' }"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                class="h-6 -scale-x-100 hidden sm:block"
                aria-hidden="true"
              >
                <path
                  d="M19.1835 7.80516L16.2188 4.83755C14.1921 2.8089 13.1788 1.79457 12.0904 2.03468C11.0021 2.2748 10.5086 3.62155 9.5217 6.31506L8.85373 8.1381C8.59063 8.85617 8.45908 9.2152 8.22239 9.49292C8.11619 9.61754 7.99536 9.72887 7.86251 9.82451C7.56644 10.0377 7.19811 10.1392 6.46145 10.3423C4.80107 10.8 3.97088 11.0289 3.65804 11.5721C3.5228 11.8069 3.45242 12.0735 3.45413 12.3446C3.45809 12.9715 4.06698 13.581 5.28476 14.8L6.69935 16.2163L2.22345 20.6964C1.92552 20.9946 1.92552 21.4782 2.22345 21.7764C2.52138 22.0746 3.00443 22.0746 3.30236 21.7764L7.77841 17.2961L9.24441 18.7635C10.4699 19.9902 11.0827 20.6036 11.7134 20.6045C11.9792 20.6049 12.2404 20.5358 12.4713 20.4041C13.0192 20.0914 13.2493 19.2551 13.7095 17.5825C13.9119 16.8472 14.013 16.4795 14.2254 16.1835C14.3184 16.054 14.4262 15.9358 14.5468 15.8314C14.8221 15.593 15.1788 15.459 15.8922 15.191L17.7362 14.4981C20.4 13.4973 21.7319 12.9969 21.9667 11.9115C22.2014 10.826 21.1954 9.81905 19.1835 7.80516Z"
                  fill="currentColor"
                />
              </svg>
              <p class="w-fit">Recursos</p>
            </router-link>
          </li>
          <li class="item flex flex-row w-fit hover:text-gray-700">
            <router-link
              class="flex flex-row gap-3 text-lg items-center"
              to=""
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                class="h-6 -scale-x-100 hidden sm:block"
                aria-hidden="true"
              >
                <path
                  d="M19.1835 7.80516L16.2188 4.83755C14.1921 2.8089 13.1788 1.79457 12.0904 2.03468C11.0021 2.2748 10.5086 3.62155 9.5217 6.31506L8.85373 8.1381C8.59063 8.85617 8.45908 9.2152 8.22239 9.49292C8.11619 9.61754 7.99536 9.72887 7.86251 9.82451C7.56644 10.0377 7.19811 10.1392 6.46145 10.3423C4.80107 10.8 3.97088 11.0289 3.65804 11.5721C3.5228 11.8069 3.45242 12.0735 3.45413 12.3446C3.45809 12.9715 4.06698 13.581 5.28476 14.8L6.69935 16.2163L2.22345 20.6964C1.92552 20.9946 1.92552 21.4782 2.22345 21.7764C2.52138 22.0746 3.00443 22.0746 3.30236 21.7764L7.77841 17.2961L9.24441 18.7635C10.4699 19.9902 11.0827 20.6036 11.7134 20.6045C11.9792 20.6049 12.2404 20.5358 12.4713 20.4041C13.0192 20.0914 13.2493 19.2551 13.7095 17.5825C13.9119 16.8472 14.013 16.4795 14.2254 16.1835C14.3184 16.054 14.4262 15.9358 14.5468 15.8314C14.8221 15.593 15.1788 15.459 15.8922 15.191L17.7362 14.4981C20.4 13.4973 21.7319 12.9969 21.9667 11.9115C22.2014 10.826 21.1954 9.81905 19.1835 7.80516Z"
                  fill="currentColor"
                />
              </svg>
              <p class="w-fit">Beneficios</p>
            </router-link>
          </li>
          <li class="item flex flex-row w-fit hover:text-gray-700">
            <router-link
              class="flex flex-row gap-3 text-lg items-center"
              to=""
            >
              <span class="w-6 hidden sm:block"></span>
              <p class="w-fit">Registrarse</p>
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.toggle span {
  height: 4.5px;
  width: 30px;
  border-radius: 2px;
  position: relative;
}
.toggle.active span:nth-child(1) {
  transform: rotate(45deg) translate(7px, 7px);
  transition: 0.4s ease;
}
.toggle.active span:nth-child(2) {
  opacity: 0;
  transition: 0.2s ease;
}
.toggle.active span:nth-child(3) {
  transform: rotate(-45deg) translate(7px, -7px);
  transition: 0.4s ease;
}

.toggle span:nth-child(1) {
  transition: 0.3s ease;
}
.toggle span:nth-child(2) {
  opacity: 1;
  transition: 0.5s ease;
}
.toggle span:nth-child(3) {
  transition: 0.3s ease;
}

.menu {
  transform: translateY(-100%);
  transition: 0.5s ease;
}
.menu.active {
  transform: translateY(0);
  transition: 0.5s ease;
}
</style>

<style></style>
