import React from 'react'

export const truncateStr = (str: string, limit: number): string =>
   str.length <= limit
      ? str
      : `${str.substring(0, limit).replace(/\s\w*$/, '')}…`

export const formattedDate = (date: string) =>
   new Date(date).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
   })
export const getShiftDate = (length: number) => length > 20

export const highlightSearchText = (text: string, highlight: string) => {
   if (!highlight || !text) return text

   const parts = text.split(new RegExp(`(${highlight})`, 'gi'))
   return (
      <span>
         {parts.map((part, i) =>
            part.toLowerCase() === highlight.toLowerCase() ? (
               <span key={i} style={{ backgroundColor: '#CCCACA' }}>
                  {part}
               </span>
            ) : (
               part
            )
         )}
      </span>
   )
}

const stringToColor = (string: string): string => {
   let hash = 0

   for (let i = 0; i < string.length; i += 1) {
      hash = string.charCodeAt(i) + ((hash << 5) - hash)
   }

   let color = '#'

   for (let i = 0; i < 3; i += 1) {
      const value = (hash >> (i * 8)) & 0xff
      color += `00${value.toString(16)}`.slice(-2)
   }

   return color
}

export const stringAvatar = (
   name: string
): {
   sx: { bgcolor: string; color: string; fontWeight: string }
   children: string
} => {
   if (!name) {
      return {
         sx: {
            bgcolor: '#363636',
            color: '#8B91CD',
            fontWeight: '600',
         },
         children: '',
      }
   }

   const nameParts = name.split(' ')

   const firstInitial = nameParts[0] ? nameParts[0][0] : ''
   const secondInitial = nameParts[1] ? nameParts[1][0] : ''

   return {
      sx: {
         bgcolor: '#363636',
         color: '#8B91CD',
         fontWeight: '600',
      },
      children: `${firstInitial}${secondInitial}`,
   }
}
