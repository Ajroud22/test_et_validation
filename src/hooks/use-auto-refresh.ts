import { useCallback, useState } from 'react'

/**
 * Hook for automatic page refresh after CRUD operations with loading state
 */
export const useAutoRefresh = () => {
  const [isRefreshing, setIsRefreshing] = useState(false)

  const refreshPage = useCallback(() => {
    setIsRefreshing(true)
    window.location.reload()
  }, [])

  const refreshAfterDelay = useCallback((delay: number = 1000, message?: string) => {
    setIsRefreshing(true)
    setTimeout(() => {
      window.location.reload()
    }, delay)
  }, [])

  const refreshWithLoading = useCallback((delay: number = 1000, message?: string) => {
    setIsRefreshing(true)
    // Show loading for a minimum time to give visual feedback
    const minLoadingTime = Math.max(delay, 800)
    setTimeout(() => {
      window.location.reload()
    }, minLoadingTime)
  }, [])

  return {
    refreshPage,
    refreshAfterDelay,
    refreshWithLoading,
    isRefreshing
  }
}