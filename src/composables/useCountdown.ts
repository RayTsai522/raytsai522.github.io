import { ref, onMounted, onUnmounted } from 'vue'

export function useCountdown(targetIsoString = '2026-12-11T06:20:00+08:00') {
  const targetDate = new Date(targetIsoString).getTime()

  const days = ref(0)
  const hours = ref(0)
  const minutes = ref(0)
  const seconds = ref(0)
  const isDeparted = ref(false)

  let timer: ReturnType<typeof setInterval> | null = null

  const updateCountdown = () => {
    const now = Date.now()
    const diff = targetDate - now

    if (diff <= 0) {
      days.value = 0
      hours.value = 0
      minutes.value = 0
      seconds.value = 0
      isDeparted.value = true
      if (timer) clearInterval(timer)
      return
    }

    days.value = Math.floor(diff / (1000 * 60 * 60 * 24))
    hours.value = Math.floor((diff / (1000 * 60 * 60)) % 24)
    minutes.value = Math.floor((diff / (1000 * 60)) % 60)
    seconds.value = Math.floor((diff / 1000) % 60)
    isDeparted.value = false
  }

  onMounted(() => {
    updateCountdown()
    timer = setInterval(updateCountdown, 1000)
  })

  onUnmounted(() => {
    if (timer) clearInterval(timer)
  })

  return {
    days,
    hours,
    minutes,
    seconds,
    isDeparted,
  }
}
