import { useState, useEffect, RefObject } from 'react'

function useScrollable(ref: RefObject<HTMLElement>): boolean {
   const [canScroll, setCanScroll] = useState(false)

   useEffect(() => {
      const container = ref.current

      const checkForScroll = () => {
         if (container && container.scrollHeight > container.clientHeight) {
            setCanScroll(true)
         } else {
            setCanScroll(false)
         }
      }

      // Check initially
      checkForScroll()

      // Check when window is resized
      window.addEventListener('resize', checkForScroll)
      return () => window.removeEventListener('resize', checkForScroll)
   }, [ref])

   return canScroll
}

export default useScrollable
