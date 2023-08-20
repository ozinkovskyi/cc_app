import { useState, useEffect } from 'react'

const useDeviceType = () => {
   const [isTouchDevice, setIsTouchDevice] = useState(false)

   useEffect(() => {
      setIsTouchDevice('ontouchstart' in document.documentElement)
   }, [])

   return { isTouchDevice }
}

export default useDeviceType
