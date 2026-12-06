import React from 'react'

import { HeaderThemeProvider } from './HeaderTheme'

// Das Lagerbuch-Design ist bewusst hell gehalten, daher gibt es keinen Dark Mode.
export const Providers: React.FC<{
  children: React.ReactNode
}> = ({ children }) => {
  return <HeaderThemeProvider>{children}</HeaderThemeProvider>
}
