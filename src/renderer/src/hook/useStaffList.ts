import { queryClient } from '@/utility/general/queryClient'
import { useQuery } from '@tanstack/react-query'

// TODO Switch to using query options
function useStaffList() {
  return useQuery({
    queryKey: ['staff list'],
    queryFn: async () => await window.api.getStaffList()
  })
}

export async function getStaffList() {
  return await queryClient.query({
    staleTime: 'static',
    queryKey: ['staff list'],
    queryFn: async () => await window.api.getStaffList()
  })
}

export default useStaffList
