<script setup>
import { ref, onMounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay } from 'swiper/modules'
import InfoBlock from '@/components/ui/InfoBlock.vue'
import producto1 from '@/assets/images/carrousel-productos/producto1.webp'
import producto2 from '@/assets/images/carrousel-productos/producto2.webp'
import producto3 from '@/assets/images/carrousel-productos/producto3.webp'
import producto4 from '@/assets/images/carrousel-productos/producto4.webp'
import producto5 from '@/assets/images/carrousel-productos/producto5.webp'
import producto6 from '@/assets/images/carrousel-productos/producto6.webp'
import 'swiper/css'
import 'swiper/css/navigation'

const heroVideo1 = ref('')
const heroVideo2 = ref('')
const heroVideo3 = ref('')

onMounted(() => {
  const quality = window.innerWidth < 640 ? '720' : '1440'
  heroVideo1.value = `/videos/carrousel1-${quality}.mp4`
  heroVideo2.value = `/videos/carrousel2-${quality}.mp4`
  heroVideo3.value = `/videos/carrousel3-${quality}.mp4`
})

const slides = ref([
  {
    id: 1,
    image: producto1,
  },
  {
    id: 2,
    image: producto2,
  },
  {
    id: 3,
    image: producto3,
  },
  {
    id: 4,
    image: producto4,
  },
  {
    id: 5,
    image: producto5,
  },
  {
    id: 6,
    image: producto6,
  },
  {
    id: 7,
    image: '',
  },
  {
    id: 8,
    image: '',
  },
  {
    id: 9,
    image: '',
  },
  {
    id: 10,
    image: '',
  },
  {
    id: 11,
    image: '',
  },
  {
    id: 12,
    image: '',
  },
  {
    id: 13,
    image: '',
  },
])
</script>

<template>
  <div>
    <Swiper
      class="w-full h-[60vh] md:h-[calc(100vh-64px)] relative"
      :modules="[Autoplay]"
      navigation
      :slides-per-view="1"
      :loop="true"
      :speed="800"
      :autoplay="{
        delay: 30000,
        disableOnInteraction: false,
      }"
    >
      <SwiperSlide class="flex items-center justify-center h-full">
        <div
          class="w-full h-full px-8 md:px-20 flex items-center justify-center relative overflow-hidden"
        >
          <video
            v-if="heroVideo1"
            :src="heroVideo1"
            class="absolute inset-0 h-full w-full object-cover object-[70%_center]"
            autoplay
            muted
            loop
            playsinline
            preload="none"
          />
          <div class="absolute inset-0 bg-black/30"></div>
          <h1
            class="relative z-1 uppercase font-extrabold text-white text-xl md:text-3xl inline-block text-left"
          >
            Diseñe y construya viviendas y edificios más eficientes,
            saludables, confortables y con mejor calidad de aire
            interior
          </h1>
        </div>
      </SwiperSlide>
      <SwiperSlide class="flex items-center justify-center h-full">
        <div
          class="w-full h-full px-8 md:px-20 flex items-center justify-center relative overflow-hidden"
        >
          <video
            v-if="heroVideo2"
            :src="heroVideo2"
            class="absolute inset-0 h-full w-full object-cover object-[70%_center]"
            autoplay
            muted
            loop
            playsinline
            preload="none"
          />
          <div class="absolute inset-0 bg-black/30"></div>
        </div>
      </SwiperSlide>
      <SwiperSlide class="flex items-center justify-center h-full">
        <div
          class="w-full h-full px-8 md:px-20 flex items-center justify-center relative overflow-hidden"
        >
          <video
            v-if="heroVideo3"
            :src="heroVideo3"
            class="absolute inset-0 h-full w-full object-cover object-[70%_center]"
            autoplay
            muted
            loop
            playsinline
            preload="none"
          />
          <div class="absolute inset-0 bg-black/30"></div>
        </div>
      </SwiperSlide>
    </Swiper>
    <div class="flex flex-col gap-32 mt-24">
      <InfoBlock
        title="¿Qué es Green Homes?"
        tag="h1"
        buttonText="Ver como funciona"
        :link="{ name: 'Certificacion' }"
      >
        <template #description>
          <p>
            Desarrollado por Argentina Green Building Council (AGBC),
            Green Homes® es un sistema de calificación diseñado para
            promover la construcción de viviendas más sustentables y
            hogares que sean más eficientes y saludables,
            confortables, resilientes y positivos para el
            medioambiente, con el objetivo de:
          </p>
        </template>
        <template #list>
          <ul class="list-disc ms-6">
            <li>Reducir el impacto del cambio climático.</li>
            <li>Mejorar nuestra salud y calidad de vida.</li>
            <li>
              Restaurar y proteger la biodiversidad y los ecosistemas
              de nuestro planeta.
            </li>
            <li>
              Impulsar la resiliencia en viviendas, edificios y
              comunidades.
            </li>
            <li>
              Contribuir a la transformación del mercado y a una
              economía sustentable
            </li>
          </ul>
        </template>
      </InfoBlock>
      <div class="flex flex-col gap-12">
        <h3 class="w-full text-2xl md:text-3xl mx-auto text-center">
          Productos Calificados
        </h3>
        <Swiper
          class="w-full relative"
          :modules="[Autoplay]"
          :autoplay="{
            delay: 1600,
            disableOnInteraction: false,
          }"
          :loop="true"
          :space-between="40"
          :slidesOffsetBefore="40"
          :slidesOffsetAfter="40"
          :breakpoints="{
            0: { slidesPerView: 2 },
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 5 },
            1440: { slidesPerView: 6 },
          }"
        >
          <SwiperSlide
            v-for="slide in slides"
            :key="slide.id"
            class="my-6"
          >
            <div
              class="flex aspect-[9/11] w-full rounded-lg bg-white shadow-lg shadow-slate-900/20"
            >
              <img
                :src="slide.image"
                :alt="`Slide ${slide.id}`"
                class="h-full w-auto object-contain bg-white"
              />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
      <InfoBlock
        title="La Certificación Green Homes® allana el camino para la transformación del mercado inmobiliario y la construcción"
        tag="h2"
        buttonText="Descarga el checklist"
        link="/"
        class="bg-slate-200 py-14 md:py-20"
      >
        <template #description>
          <p>
            Calcule valores de resistencia (R) y transmitancia (K)
            térmica comparando materiales y espesores de la envolvente
            para evaluar su desempeño térmico y seleccionar productos
            más eficientes recomendados según su zona climática.
          </p>
        </template>
        <template #list>
          <ul class="list-disc ms-6">
            <li>Mayor confort en los ambientes</li>
            <li>Temperaturas constantes</li>
            <li>Menos corrientes y fugas de aire</li>
            <li>Durabilidad de los materiales</li>
            <li>Bajos costos de energía</li>
            <li>Bajo consumo de agua</li>
            <li>Calidad del aire interior saludable</li>
          </ul>
        </template>
      </InfoBlock>
    </div>
  </div>
</template>
