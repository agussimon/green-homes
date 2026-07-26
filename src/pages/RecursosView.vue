<script setup>
import RecursoBlock from '@/components/ui/RecursoBlock.vue'
import aislacionImage from '@/assets/images/recursos/calculadora-aislacion.webp'
import guiaImage from '@/assets/images/recursos/guia-tecnica-regional.webp'
import manualImage from '@/assets/images/recursos/manual-green-homes.webp'
import profesionalesImage from '@/assets/images/recursos/profesionales-calificados.webp'
</script>

<template>
  <div
    class="flex flex-col gap-24 px-12 md:px-18 lg:px-24 pt-24 pb-32"
  >
    <div
      class="flex flex-col text-center gap-6 md:gap-10 max-w-2xl mx-auto"
    >
      <h1 class="text-4xl md:text-5xl font-extrabold text-gray-900">
        Recursos
      </h1>
      <p>
        Acceda a nuestros recursos útiles — incluidos calculadoras,
        manuales, guías técnicas y formas de encontrar profesionales
        calificados en el mercado local y regional
      </p>
    </div>
    <div
      class="grid md:grid-cols-2 xl:grid-cols-3 gap-18 lg:gap-28 xl:gap-24"
    >
      <RecursoBlock
        title="Calculadora de Aislación"
        button-text="Calcule la aislación de su casa"
        :image-src="aislacionImage"
        image-alt="Calculadora de Aislación"
      >
        <template #description>
          <p>
            Las viviendas y edificios con certificación Green Homes®,
            ya sean nuevas o renovadas, consumen menos energía siendo
            en promedio un 50% más eficientes energéticamente que las
            nuevas o existentes construidas de forma convencional,
            logrando además:
          </p>
        </template>
      </RecursoBlock>
      <RecursoBlock
        title="Guía Técnica Regional"
        button-text="Descargá la Guía Técnica"
        :image-src="guiaImage"
        image-alt="Guía Técnica Regional"
        link="https://agbc.org.ar/descarga-3/"
      >
        <template #description>
          <p>
            Descargue nuestra
            <strong class="text-green-500"
              >Guía Técnica Regional</strong
            >, documento de referencia práctica con recomendaciones y
            criterios técnicos para mejorar la eficiencia energética
            de las viviendas, ajustados a las distintas zonas
            climáticas.
          </p>
        </template>
      </RecursoBlock>
      <RecursoBlock
        title="Manual del Programa Green Homes®"
        button-text="Descargá el Manual del Programa"
        :image-src="manualImage"
        image-alt="Manual del Programa Green Homes"
        link="https://agbc.org.ar/descarga-3/"
      >
        <template #description>
          <p>
            Descargue nuestro
            <strong class="text-green-500"
              >Manual del Programa Green Homes®</strong
            >
            para viviendas que acompaña a las partes interesadas en la
            planificación, diseño, construcción y operación de
            viviendas más sustentables.
          </p>
        </template>
      </RecursoBlock>
      <RecursoBlock
        title="Encuentre profesionales en construcción verde"
        button-text="Ver profesionales calificados"
        :image-src="profesionalesImage"
        image-alt="Profesionales calificados en construcción verde"
      >
        <template #description>
          <p>
            Encontrará
            <strong class="text-green-500"
              >profesionales calificados en crear espacios saludables
              y sustentables</strong
            >
            utilizando los mejores materiales y prácticas de
            construcción verde.
          </p>
        </template>
      </RecursoBlock>
    </div>
  </div>
</template>
