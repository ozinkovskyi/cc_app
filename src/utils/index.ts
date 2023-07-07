export const truncateStr = (str: string, limit: number): string =>
   str.length <= limit
      ? str
      : `${str.substring(0, limit).replace(/\s\w*$/, '')}…`

export const formattedDate = (date: string) =>
   new Date(date).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
   })
