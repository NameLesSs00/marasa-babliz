import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createShip,
  deleteShip,
  deleteShipImage,
  getShipAllLanguages,
  getShipById,
  getShips,
  reorderShipFacilities,
  reorderShipImages,
  updateShip,
  uploadShipImages,
} from "@/clientApi/shipsApi";
import { extractErrorMessage } from "@/shared/utils/errorHandler";
import {
  CreateShipPayload,
  ShipFacilityOrder,
  ShipImageOrder,
  ShipListQueryParams,
  UpdateShipPayload,
} from "@/models/ship";

export const SHIPS_QUERY_KEY = "ships";

export function useShipsQuery(params?: ShipListQueryParams) {
  return useQuery({
    queryKey: [SHIPS_QUERY_KEY, params],
    queryFn: () => getShips(params),
  });
}

export function useShipByIdQuery(
  id?: string,
  language = "en",
  enabled = true
) {
  return useQuery({
    queryKey: [SHIPS_QUERY_KEY, "detail", id, language],
    queryFn: () => getShipById(id!, language),
    enabled: Boolean(id) && enabled,
  });
}

export function useShipMultiLangQuery(id?: string, enabled = true) {
  return useQuery({
    queryKey: [SHIPS_QUERY_KEY, "multiLang", id],
    queryFn: () => getShipAllLanguages(id!),
    enabled: Boolean(id) && enabled,
    staleTime: 0,
  });
}

function useShipMutation<TInput, TOutput>(
  mutationFn: (input: TInput) => Promise<TOutput>,
  successMessage: string,
  errorMessage: string
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [SHIPS_QUERY_KEY] });
      toast.success(successMessage);
    },
    onError: (error: unknown) => {
      toast.error(extractErrorMessage(error, errorMessage));
    },
  });
}

export function useCreateShipMutation() {
  return useShipMutation<CreateShipPayload, unknown>(
    createShip,
    "Ship created successfully",
    "Failed to create ship"
  );
}

export function useUpdateShipMutation() {
  return useShipMutation<UpdateShipPayload, unknown>(
    updateShip,
    "Ship updated successfully",
    "Failed to update ship"
  );
}

export function useDeleteShipMutation() {
  return useShipMutation<string, void>(
    deleteShip,
    "Ship deleted successfully",
    "Failed to delete ship"
  );
}

export function useReorderShipFacilitiesMutation(shipId?: string) {
  return useShipMutation<ShipFacilityOrder[], unknown>(
    (facilityOrders) => reorderShipFacilities(shipId!, facilityOrders),
    "Facility order updated",
    "Failed to update facility order"
  );
}

export function useUploadShipImagesMutation(shipId?: string) {
  return useShipMutation<File[], unknown>(
    (files) => uploadShipImages(shipId!, files),
    "Ship photos uploaded",
    "Failed to upload ship photos"
  );
}

export function useDeleteShipImageMutation(shipId?: string) {
  return useShipMutation<string, void>(
    (imageId) => deleteShipImage(shipId!, imageId),
    "Ship photo deleted",
    "Failed to delete ship photo"
  );
}

export function useReorderShipImagesMutation(shipId?: string) {
  return useShipMutation<ShipImageOrder[], void>(
    (imageOrders) => reorderShipImages(shipId!, imageOrders),
    "Ship photo order updated",
    "Failed to update ship photo order"
  );
}
