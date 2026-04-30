import { useQuery } from "@tanstack/react-query";
import { getMyTickets, getTicketDetails, getTicketCategories } from "../api/supportService";

export const useSupportCategories = () => {
  return useQuery({
    queryKey: ['support', 'categories'],
    queryFn: getTicketCategories,
    staleTime: 60 * 60 * 1000, // 1 hour
  });
};

export const useMyTickets = () => {
  return useQuery({
    queryKey: ['support', 'my-tickets'],
    queryFn: () => getMyTickets(),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useTicketDetails = (id: string | number | undefined) => {
  return useQuery({
    queryKey: ['support', 'ticket', id],
    queryFn: () => getTicketDetails(id!),
    enabled: !!id,
    staleTime: 1 * 60 * 1000, // 1 minute
  });
};
