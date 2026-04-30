import { create } from 'zustand'

const useScrollStore = create((set) => ({
  scrollProgress: 0,   // 0–1 across entire page
  chapter: 1,          // 1–8 active chapter
  lenisRef: null,

  setScrollProgress: (progress) => {
    const chapter = Math.min(8, Math.max(1, Math.ceil(progress * 8) || 1))
    set({ scrollProgress: progress, chapter })
  },

  setLenis: (lenis) => set({ lenisRef: lenis }),
}))

export default useScrollStore
