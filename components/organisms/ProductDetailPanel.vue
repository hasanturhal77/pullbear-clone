<script setup lang="ts">
import type { Product } from '../../types'
import { useCartStore } from '../../stores/cart'

const props = defineProps<{
  product: Product
}>()

const cartStore = useCartStore()
const { success } = useToast()
const { isFav, toggle } = useFavorites()

const selectedSize = ref(props.product.sizes[0] || 'M')
const selectedColor = ref(props.product.colors[0] || 'Siyah')
const quantity = ref(1)

const addToCart = () => {
  cartStore.addToCart(props.product, selectedSize.value, selectedColor.value, quantity.value)
  success(`${props.product.name} sepete eklendi`)
}
</script>

<template>
  <div class="space-y-6">
    <div class="space-y-2">
      <div class="flex items-center gap-2">
        <BaseBadge v-if="product.isNew">Yeni</BaseBadge>
        <BaseBadge v-if="product.isCampaign" color="red">İndirim</BaseBadge>
      </div>
      <BaseHeading :level="1">{{ product.name }}</BaseHeading>
      <RatingStars :rating="product.rating" :review-count="product.reviewCount" />
      <PriceTag :price="product.price" :original-price="product.originalPrice" />
    </div>

    <p class="text-xs leading-relaxed text-neutral-600">{{ product.description }}</p>

    <div class="space-y-2">
      <BaseLabel>Beden: {{ selectedSize }}</BaseLabel>
      <SizeSelector v-model="selectedSize" :sizes="product.sizes" />
    </div>

    <div class="space-y-2">
      <BaseLabel>Renk: {{ selectedColor }}</BaseLabel>
      <ColorSelector v-model="selectedColor" :colors="product.colors" />
    </div>

    <div class="space-y-2">
      <BaseLabel>Adet</BaseLabel>
      <QuantityCounter v-model="quantity" />
    </div>

    <div class="flex gap-3 pt-2">
      <BaseButton class="flex-1" size="lg" :disabled="!product.inStock" @click="addToCart">
        {{ product.inStock ? 'Sepete Ekle' : 'Stokta Yok' }}
      </BaseButton>
      <BaseButton variant="outline" size="lg" @click="toggle(product)">
        {{ isFav(product.id) ? 'Favorilerde' : 'Favori' }}
      </BaseButton>
    </div>
  </div>
</template>