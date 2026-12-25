import type { Product, WishList } from '~/types'
export function useWishLists() {
  const auth = useAuthStore(),
    fav = useFavoritesStore()
  const reference = useReference()
  const key = computed(() =>
    auth.user ? 'pb-lists-' + (reference ? 'sample-' : 'course-') + auth.user.uid : '',
  )
  const groups = ref<WishList[]>([]),
    selected = ref(-1),
    name = ref(''),
    warning = ref('')
  const current = computed(() => groups.value[selected.value])
  const visible = computed(() =>
    fav.items.filter((p) => !current.value || current.value.ids.includes(p.id)),
  )
  watch(
    key,
    (id) => {
      selected.value = -1
      groups.value = []
      if (!id) return
      try {
        const rows: unknown = JSON.parse(localStorage.getItem(id) || '[]')
        if (Array.isArray(rows))
          groups.value = rows.filter(
            (v) =>
              v &&
              typeof v.name === 'string' &&
              Array.isArray(v.ids) &&
              v.ids.every((x: unknown) => typeof x === 'string'),
          )
      } catch {
        warning.value = 'Bu cihazdaki listeler okunamadı.'
      }
    },
    { immediate: true },
  )
  function persist() {
    if (!key.value) return
    try {
      localStorage.setItem(key.value, JSON.stringify(groups.value))
    } catch {
      warning.value = 'Tarayıcı depolaması kapalı. Liste sadece bu pencere açıkken saklanır.'
    }
  }
  function save(rename: boolean) {
    const title = name.value.trim()
    if (
      !key.value ||
      !title ||
      title.length > 32 ||
      [
        'favorilerim',
        ...groups.value
          .filter((_, i) => !rename || i !== selected.value)
          .map((g) => normalizeSearch(g.name)),
      ].includes(normalizeSearch(title))
    ) {
      warning.value = '1–32 karakter uzunluğunda farklı bir liste adı yaz.'
      return false
    }
    if (rename && current.value) current.value.name = title
    else selected.value = groups.value.push({ name: title, ids: [] }) - 1
    name.value = ''
    persist()
    return true
  }
  function toggle(p: Product) {
    if (current.value) {
      if (!fav.has(p)) fav.toggle(p)
      current.value.ids = current.value.ids.includes(p.id)
        ? current.value.ids.filter((id) => id !== p.id)
        : [...current.value.ids, p.id]
    } else {
      if (fav.has(p)) for (const list of groups.value) list.ids = list.ids.filter((id) => id !== p.id)
      fav.toggle(p)
    }
    persist()
  }
  function discard() {
    if (!current.value) return
    groups.value.splice(selected.value, 1)
    selected.value = -1
    persist()
  }
  return { groups, selected, name, warning, current, visible, save, toggle, discard }
}
