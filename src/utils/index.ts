export const truncateStr = (str: string, limit: number): string =>
   str.length <= limit
      ? str
      : `${str.substring(0, limit).replace(/\s\w*$/, '')}…`
