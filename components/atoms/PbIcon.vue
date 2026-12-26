<script setup lang="ts">
import {
  Globe,
  Store,
  MapPin,
  Truck,
  Package,
  Gift,
  RotateCcw,
  UserRound,
  Mail,
  MessageCircle,
  Eye,
  EyeOff,
  ArrowLeft,
  Shirt,
  CreditCard,
  CircleDot,
  Copy,
  Pencil,
  House,
  Heart,
  Search,
  X,
  Plus,
  Minus,
  ChevronRight,
  ChevronLeft,
  Check,
  Accessibility,
  Trash2,
  ArrowUpRight,
  ChevronDown,
} from 'lucide-vue-next'
const icons = {
  Globe,
  Store,
  MapPin,
  Truck,
  Package,
  Gift,
  RotateCcw,
  UserRound,
  Mail,
  MessageCircle,
  Eye,
  EyeOff,
  ArrowLeft,
  Shirt,
  CreditCard,
  CircleDot,
  Copy,
  Pencil,
  House,
  Heart,
  Search,
  X,
  Plus,
  Minus,
  ChevronRight,
  ChevronLeft,
  Check,
  Accessibility,
  Trash2,
  ArrowUpRight,
  ChevronDown,
}
defineProps<{ name: keyof typeof icons; size?: number; filled?: boolean }>()
</script>
<template>
  <component
    :is="icons[name]"
    aria-hidden="true"
    :size="size || 16"
    :stroke-width="1.45"
    :fill="filled ? 'currentColor' : 'none'"
  />
</template>
