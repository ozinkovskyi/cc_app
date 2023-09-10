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
export const getShiftDate = (length: number) => length > 40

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
