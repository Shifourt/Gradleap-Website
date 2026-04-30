import { useQuery } from "@tanstack/react-query";
import { bookService } from "../api/bookService";
import { getResources } from "../api/resourceService";
import { bundleService } from "../api/bundleService";

export const useBooks = () => {
  return useQuery({
    queryKey: ['books'],
    queryFn: () => bookService.getAllBooks(),
    staleTime: 10 * 60 * 1000,
  });
};

export const useResources = () => {
  return useQuery({
    queryKey: ['resources'],
    queryFn: getResources,
    staleTime: 15 * 60 * 1000,
  });
};

export const useBundles = () => {
  return useQuery({
    queryKey: ['bundles'],
    queryFn: () => bundleService.getAllBundles(),
    staleTime: 20 * 60 * 1000,
  });
};
