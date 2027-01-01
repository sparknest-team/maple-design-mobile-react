import { useRef, useState } from "react";
import { IconEdit } from "@maple-design/icons-react";
import { Dialog } from "../../dialog";
import { Loading } from "../../loading";
import { Textarea } from "../../textarea";
import type { MapProps } from "../types";

export interface MapPoiCardProps {
  n: (suffix?: string) => string;
  classes: (...items: Array<string | false | null | undefined | [unknown, string]>) => string;
  hasSelection: boolean;
  isGeocoding: boolean;
  showName: boolean;
  showEditDialog: boolean;
  poiName: string;
  poiAddress: string;
  displayAddress: string;
  canEditAddress: boolean;
  editLabel: string;
  popupContainer?: MapProps["popupContainer"];
  onCommitAddress: (address: string) => void;
}

export function MapPoiCard({
  n,
  classes,
  hasSelection,
  isGeocoding,
  showName,
  showEditDialog,
  poiName,
  poiAddress,
  displayAddress,
  canEditAddress,
  editLabel,
  popupContainer,
  onCommitAddress,
}: MapPoiCardProps) {
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const editingAddressRef = useRef("");

  return (
    <>
      <div className={classes(n("poi"), [!hasSelection && !isGeocoding, n("poi--empty")])}>
        {isGeocoding ? (
          <Loading loading />
        ) : (
          <>
            {showName && poiName ? <div className={n("poi-name")}>{poiName}</div> : null}
            {displayAddress || canEditAddress ? (
              <div className={n("poi-address")}>
                {displayAddress ? <span>{displayAddress}</span> : null}
                {canEditAddress ? (
                  <button
                    type="button"
                    className={n("poi-edit-button")}
                    aria-label={editLabel}
                    onClick={() => {
                      editingAddressRef.current = poiAddress;
                      setEditDialogOpen(true);
                    }}
                  >
                    <IconEdit aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            ) : null}
          </>
        )}
      </div>

      {showEditDialog ? (
        <Dialog
          open={editDialogOpen}
          title={editLabel}
          popupContainer={popupContainer}
          unmountOnClose
          onOpenChange={nextOpen => {
            if (nextOpen) editingAddressRef.current = poiAddress;
            setEditDialogOpen(nextOpen);
          }}
          onConfirm={() => {
            onCommitAddress(editingAddressRef.current.trim());
            setEditDialogOpen(false);
          }}
        >
          <Textarea
            className={n("address-editor")}
            defaultValue={poiAddress}
            autoSize={{ minRows: 2, maxRows: 4 }}
            onChange={val => {
              editingAddressRef.current = val ?? "";
            }}
          />
        </Dialog>
      ) : null}
    </>
  );
}
