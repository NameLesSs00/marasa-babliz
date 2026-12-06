"use client";

import { useState } from "react";
import {
  FiAnchor,
  FiChevronLeft,
  FiChevronRight,
  FiPlus,
  FiSearch,
} from "react-icons/fi";
import AdminShell from "@/components/adminComp/Common/AdminShell";
import ConfirmDeleteDialog from "@/components/adminComp/Common/ConfirmDeleteDialog";
import { ShipApiItem } from "@/models/ship";
import {
  useDeleteShipMutation,
  useShipsQuery,
} from "@/features/ships/useShips";
import ShipsTable from "./ShipsTable";
import ShipFormDrawer from "./ShipFormDrawer";
import ShipImagesDrawer from "./ShipImagesDrawer";
import ShipFacilitiesReorderDrawer from "./ShipFacilitiesReorderDrawer";

const PAGE_SIZE = 12;

export default function AdminShipsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingShipId, setEditingShipId] = useState<string | null>(null);
  const [selectedShipForImages, setSelectedShipForImages] =
    useState<ShipApiItem | null>(null);
  const [selectedShipForFacilities, setSelectedShipForFacilities] =
    useState<ShipApiItem | null>(null);
  const [deletingShip, setDeletingShip] = useState<ShipApiItem | null>(null);

  const shipsQuery = useShipsQuery({
    pageNumber: page,
    pageSize: PAGE_SIZE,
    search: search.trim(),
    language: "en",
  });
  const deleteMutation = useDeleteShipMutation();
  const ships = shipsQuery.data || [];
  const canGoNext = ships.length === PAGE_SIZE;

  const handleCreate = () => {
    setEditingShipId(null);
    setIsFormOpen(true);
  };

  const handleEdit = (ship: ShipApiItem) => {
    setEditingShipId(ship.id);
    setIsFormOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (!deletingShip) return;
    deleteMutation.mutate(deletingShip.id, {
      onSuccess: () => setDeletingShip(null),
    });
  };

  return (
    <AdminShell
      eyebrow="Fleet & Operations"
      title="Ships"
      subtitle="Manage ship profiles, onboard facilities, and gallery photos."
      action={
        <button
          type="button"
          onClick={handleCreate}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#102c4c] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#087ea5] sm:text-sm"
        >
          <FiPlus className="h-4 w-4 text-[#e1f6fa]" />
          <span>Add Ship</span>
        </button>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-80">
            <FiSearch className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search ships..."
              aria-label="Search ships"
              className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-10 pr-4 text-xs outline-none focus:border-[#102c4c]"
            />
          </div>
          <div className="text-xs font-medium text-gray-500">
            Ships on this page:{" "}
            <span className="font-bold text-[#102c4c]">{ships.length}</span>
          </div>
        </div>

        {shipsQuery.isError ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-white p-10 text-center shadow-xs"
          >
            <FiAnchor className="mx-auto mb-3 h-7 w-7 text-red-500" />
            <p className="mb-1 text-sm font-bold text-[#102c4c]">
              Could not load ships.
            </p>
            <button
              type="button"
              onClick={() => shipsQuery.refetch()}
              className="mt-2 rounded-xl bg-[#102c4c] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#087ea5]"
            >
              Retry
            </button>
          </div>
        ) : (
          <ShipsTable
            ships={ships}
            isLoading={shipsQuery.isLoading}
            onEdit={handleEdit}
            onDelete={setDeletingShip}
            onOpenImages={setSelectedShipForImages}
            onOpenFacilities={setSelectedShipForFacilities}
          />
        )}

        {(page > 1 || canGoNext) && (
          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={page <= 1 || shipsQuery.isLoading}
              aria-label="Previous page"
              className="cursor-pointer rounded-xl border border-gray-200 bg-white p-2 text-gray-600 transition hover:text-[#102c4c] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <FiChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-2 text-xs font-semibold text-[#102c4c]">
              Page {page}
            </span>
            <button
              type="button"
              onClick={() => setPage((current) => current + 1)}
              disabled={!canGoNext || shipsQuery.isLoading}
              aria-label="Next page"
              className="cursor-pointer rounded-xl border border-gray-200 bg-white p-2 text-gray-600 transition hover:text-[#102c4c] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <FiChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <ShipFormDrawer
        shipId={editingShipId}
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingShipId(null);
        }}
      />

      {selectedShipForImages && (
        <ShipImagesDrawer
          ship={selectedShipForImages}
          isOpen
          onClose={() => setSelectedShipForImages(null)}
        />
      )}

      {selectedShipForFacilities && (
        <ShipFacilitiesReorderDrawer
          ship={selectedShipForFacilities}
          isOpen
          onClose={() => setSelectedShipForFacilities(null)}
        />
      )}

      <ConfirmDeleteDialog
        isOpen={Boolean(deletingShip)}
        title="Delete Ship"
        description={`Are you sure you want to delete ${
          deletingShip?.name || "this ship"
        }? This action cannot be undone.`}
        confirmLabel="Delete Ship"
        isPending={deleteMutation.isPending}
        onConfirm={handleDeleteConfirm}
        onClose={() => setDeletingShip(null)}
      />
    </AdminShell>
  );
}
