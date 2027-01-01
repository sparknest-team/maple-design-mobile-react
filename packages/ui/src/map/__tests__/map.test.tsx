import { useRef, useState } from "react";
import { act, fireEvent, render, waitFor } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import type {
  CoordinateSystem,
  LngLat,
  Locator,
  MapProvider,
  PoiItem,
  VendorId,
} from "@sparknest/map-core";
import { Form, FormItem } from "../../form";
import {
  Map,
  MapSelect,
  createAdcodeResolver,
  type MapExpose,
  type MapSelectInstance,
  type MapValue,
} from "../index";

export interface MockMapProviderOptions {
  vendor?: VendorId;
  nativeCrs?: CoordinateSystem;
  defaultCrs?: CoordinateSystem;
  onLoad?: (signal?: AbortSignal) => Promise<void> | void;
  search?: (keyword: string, options: { signal: AbortSignal }) => Promise<{ items: PoiItem[] }>;
  resolvePoiDetail?: (poi: PoiItem, options: { signal: AbortSignal }) => Promise<PoiItem>;
  reverseGeocode?: (pos: LngLat, options: { signal: AbortSignal }) => Promise<Record<string, any>>;
}

export function createMockMapProvider(overrides: MockMapProviderOptions = {}) {
  let callbacks:
    | {
        onTilesLoaded: () => void;
        onClick: (payload: { location: LngLat; pixel?: any; originalEvent?: unknown }) => void;
        onMoveStart: (center: LngLat) => void;
        onMoveEnd: (center: LngLat, zoom: number) => void;
        onZoomEnd: (zoom: number, center: LngLat) => void;
      }
    | undefined;
  let currentCenter: LngLat = { lng: 116.397428, lat: 39.90923 };
  let currentZoom = 15;
  let destroyed = false;
  let lastInteraction: Record<string, any> | undefined;
  let resizeCount = 0;
  const markers: any[] = [];
  const polylines: any[] = [];
  const polygons: any[] = [];
  const circles: any[] = [];
  const infoWindows: any[] = [];
  const nativeMap = { mock: true };

  const provider: MapProvider = {
    vendor: overrides.vendor ?? "amap",
    nativeCrs: overrides.nativeCrs ?? "gcj02",
    defaultCrs: overrides.defaultCrs ?? "gcj02",
    capabilities: {
      pitch: false,
      rotation: false,
      nativeAdcode: false,
      domMarker: true,
      batchMarkerLayer: false,
      vectorCircle: true,
    },
    async load(signal) {
      await overrides.onLoad?.(signal);
    },
    createMapDriver(_container, init) {
      currentCenter = { ...init.center };
      currentZoom = init.zoom;
      lastInteraction = {
        dragEnable: init.dragEnable,
        zoomEnable: init.zoomEnable,
        scrollWheelZoom: init.scrollWheelZoom,
        doubleClickZoom: init.doubleClickZoom,
        keyboardEnable: init.keyboardEnable,
      };
      return {
        bindEvents(cbs) {
          callbacks = cbs;
          return () => {
            if (callbacks === cbs) callbacks = undefined;
          };
        },
        getCamera: () => ({ center: { ...currentCenter }, zoom: currentZoom, pitch: 0, rotation: 0 }),
        setCamera(opts) {
          if (opts.center) currentCenter = { ...opts.center };
          if (opts.zoom !== undefined) currentZoom = opts.zoom;
          callbacks?.onMoveEnd({ ...currentCenter }, currentZoom);
        },
        getBounds: () => ({
          southWest: { lng: currentCenter.lng - 0.01, lat: currentCenter.lat - 0.01 },
          northEast: { lng: currentCenter.lng + 0.01, lat: currentCenter.lat + 0.01 },
        }),
        fitBounds: () => {},
        resize: () => {
          resizeCount++;
        },
        project: ll => ({ x: ll.lng, y: ll.lat }),
        unproject: pt => ({ lng: pt.x, lat: pt.y }),
        setInteraction: opts => {
          lastInteraction = { ...lastInteraction, ...opts };
        },
        createMarker(markerInit) {
          const item = { ...markerInit, removed: false };
          markers.push(item);
          return {
            update: patch => Object.assign(item, patch),
            remove: () => {
              item.removed = true;
            },
            getNativeInstance: () => item,
          };
        },
        createPolyline(lineInit) {
          const item = { ...lineInit, removed: false };
          polylines.push(item);
          return {
            update: patch => Object.assign(item, patch),
            onClick: () => () => {},
            remove: () => {
              item.removed = true;
            },
            getNativeInstance: () => item,
          };
        },
        createPolygon(polyInit) {
          const item = { ...polyInit, removed: false };
          polygons.push(item);
          return {
            update: patch => Object.assign(item, patch),
            onClick: () => () => {},
            remove: () => {
              item.removed = true;
            },
            getNativeInstance: () => item,
          };
        },
        createCircle(circleInit) {
          const item = { ...circleInit, removed: false };
          circles.push(item);
          return {
            update: patch => Object.assign(item, patch),
            remove: () => {
              item.removed = true;
            },
            getNativeInstance: () => item,
          };
        },
        createInfoWindow(iwInit) {
          const item = { ...iwInit, removed: false };
          infoWindows.push(item);
          return {
            open: () => {
              item.open = true;
            },
            close: () => {
              item.open = false;
            },
            update: patch => Object.assign(item, patch),
            remove: () => {
              item.removed = true;
            },
            getNativeInstance: () => item,
          };
        },
        destroy: () => {
          destroyed = true;
        },
        getNativeInstance: () => nativeMap,
      };
    },
    createServiceDriver: () => ({
      search: overrides.search
        ? async (kw, opts) => ({ page: 1, pageSize: 10, ...(await overrides.search!(kw, opts)) })
        : async kw => ({
            page: 1,
            pageSize: 10,
            items: [
              {
                id: `poi-${kw}`,
                name: `Result:${kw}`,
                address: `Addr:${kw}`,
                location: { lng: 121.47, lat: 31.23 },
              },
            ],
          }),
      resolvePoiDetail: overrides.resolvePoiDetail
        ? (poi, opts) => overrides.resolvePoiDetail!(poi, opts)
        : async poi => ({
            ...poi,
            location: poi.location ?? { lng: 151.2093, lat: -33.8688 },
            needsDetail: false,
          }),
      reverseGeocode: overrides.reverseGeocode
        ? (pos, opts) => overrides.reverseGeocode!(pos, opts)
        : async pos => ({
            address: `RGeo:${pos.lng},${pos.lat}`,
            name: "MockPlace",
            province: "Shanghai",
          }),
      destroy: () => {},
    }),
  };

  return {
    provider,
    markers,
    polylines,
    polygons,
    circles,
    infoWindows,
    isDestroyed: () => destroyed,
    getResizeCount: () => resizeCount,
    getLastInteraction: () => lastInteraction,
    emitMoveEnd: (lng: number, lat: number, zoom = currentZoom) => {
      currentCenter = { lng, lat };
      currentZoom = zoom;
      callbacks?.onMoveEnd({ lng, lat }, zoom);
    },
    emitZoomEnd: (zoom = currentZoom) => {
      currentZoom = zoom;
      callbacks?.onZoomEnd(zoom, { ...currentCenter });
    },
    emitTilesLoaded: () => {
      callbacks?.onTilesLoaded();
    },
  };
}

describe("Map & MapSelect with @sparknest/map-core v1.3 (Maple React)", () => {
  test("initializes engine, backfills missing fields, exposes v1.3 CoreMapInstance (no getContext) for tuple overlays, and cleans up", async () => {
    const mock = createMockMapProvider();
    const geocoder = vi.fn(async (lng: number, lat: number) => ({
      address: `Resolved ${lng},${lat}`,
      name: "ResolvedName",
      province: "Beijing",
    }));
    const onMoveEnd = vi.fn();
    const onZoomEnd = vi.fn();
    const onTilesLoaded = vi.fn();
    let capturedRef: MapExpose | null = null;
    let marker: { remove: () => void } | null = null;

    function Harness() {
      const [val, setVal] = useState<MapValue | null>({ longitude: 116.4, latitude: 39.9 });
      const mapRef = useRef<MapExpose>(null);
      return (
        <Map
          ref={inst => {
            mapRef.current = inst;
            capturedRef = inst;
          }}
          vendor="amap"
          provider={mock.provider}
          value={val}
          onChange={setVal}
          geocoder={geocoder}
          showName
          onMoveEnd={onMoveEnd}
          onZoomEnd={onZoomEnd}
          onTilesLoaded={onTilesLoaded}
          onStatusChange={status => {
            if (status.phase !== "ready") return;
            const map = mapRef.current?.getMap();
            if (!map) return;
            marker = map.addMarker({
              position: [116.4, 39.9],
              label: "Start",
            });
          }}
        />
      );
    }

    const { container, unmount } = render(<Harness />);
    await waitFor(() => {
      expect(container.querySelector(".mp-map__poi-name")?.textContent).toBe("ResolvedName");
      expect(mock.markers).toHaveLength(1);
      expect((capturedRef as any)?.getContext).toBeUndefined();
      expect(capturedRef?.getMap()).toBeTruthy();
    });

    await act(async () => {
      mock.emitMoveEnd(121.5, 31.2);
      mock.emitZoomEnd(16);
      mock.emitTilesLoaded();
    });

    expect(onMoveEnd).toHaveBeenCalledTimes(1);
    expect(onZoomEnd).toHaveBeenCalledTimes(1);
    expect(onTilesLoaded).toHaveBeenCalledTimes(1);

    (marker as { remove: () => void } | null)?.remove();
    expect(mock.markers[0].removed).toBe(true);
    unmount();
    expect(mock.isDestroyed()).toBe(true);
  });

  test("ignores programmatic setCamera moveEnd while reacting to user moveEnd", async () => {
    const mock = createMockMapProvider();
    const geocoder = vi.fn(async (lng: number, lat: number) => ({
      address: `Addr ${lng},${lat}`,
    }));
    const onChange = vi.fn();
    let mapRef: MapExpose | null = null;

    const { unmount } = render(
      <Map
        ref={inst => {
          mapRef = inst;
        }}
        defaultValue={{ longitude: 116.4, latitude: 39.9, address: "Start" }}
        provider={mock.provider}
        geocoder={geocoder}
        onChange={onChange}
      />,
    );

    await waitFor(() => {
      expect(mapRef?.getMap()).toBeTruthy();
    });
    geocoder.mockClear();

    await act(async () => {
      mapRef?.getMap()?.setCamera({ center: [120.5, 30.5], animate: false });
    });
    await new Promise(r => setTimeout(r, 220));
    expect(geocoder).not.toHaveBeenCalled();
    expect(onChange).not.toHaveBeenCalled();

    await act(async () => {
      mock.emitMoveEnd(121.47, 31.23);
    });
    await waitFor(() => {
      expect(geocoder).toHaveBeenCalledTimes(1);
      expect(onChange).toHaveBeenCalledTimes(1);
    });
    unmount();
  });

  test("MapSelect supports bottom-sheet Popup draft isolation, popupProps, readPretty, emptyText, disabled Form inheritance, clearable emptyValue, and beforeCommit", async () => {
    const mock = createMockMapProvider();
    const external = { longitude: 116.4, latitude: 39.9, address: "Initial HQ" };
    const snapshot = { ...external };
    let allowCommit = false;
    const beforeCommit = vi.fn(async () => allowCommit);

    function PickerHarness() {
      const [val, setVal] = useState<MapValue | null>(external);
      return (
        <div>
          <MapSelect
            editMode="direct"
            value={val}
            onChange={setVal}
            provider={mock.provider}
            serviceHost="https://proxy.example.com/_AMapService"
            mapId="MY_MAP_ID"
            geocoder={async (lng, lat) => ({ address: `Addr ${lng},${lat}` })}
            beforeCommit={beforeCommit}
            popupProps={{ overlayClosable: false, open: false }}
            clearable
            emptyValue={null}
            popupContainer={false}
          />
          <output data-testid="committed">{val ? val.address : "EMPTY"}</output>
        </div>
      );
    }

    const { container, getByTestId, unmount } = render(<PickerHarness />);
    expect(external).toEqual(snapshot);
    expect(container.querySelector(".mp-map-select__value")?.textContent).toBe("Initial HQ");

    fireEvent.click(container.querySelector(".mp-map-select__trigger")!);
    await waitFor(() => {
      expect(container.querySelector(".mp-map-select__sheet")).not.toBeNull();
    });

    await act(async () => {
      mock.emitMoveEnd(120.2, 30.3);
    });
    await waitFor(() => {
      expect(container.querySelector(".mp-map__poi-address")?.textContent).toBe("Addr 120.2,30.3");
    });
    expect(getByTestId("committed").textContent).toBe("Initial HQ");

    const buttons = Array.from(container.querySelectorAll("button"));
    const confirmBtn = buttons.find(b =>
      /确认|确定|Ok|Confirm/i.test(b.textContent || ""),
    ) as HTMLButtonElement;
    fireEvent.click(confirmBtn);
    await waitFor(() => {
      expect(beforeCommit).toHaveBeenCalledTimes(1);
      expect(confirmBtn.disabled).toBe(false);
    });
    expect(getByTestId("committed").textContent).toBe("Initial HQ");

    allowCommit = true;
    fireEvent.click(confirmBtn);
    await waitFor(() => {
      expect(getByTestId("committed").textContent).toBe("Addr 120.2,30.3");
    });

    const clearBtn = container.querySelector(".mp-field-decorator__clear-btn")!;
    fireEvent.click(clearBtn);
    expect(getByTestId("committed").textContent).toBe("EMPTY");
    expect(external).toEqual(snapshot);
    unmount();

    const disabledRender = render(
      <Form disabled>
        <FormItem field="loc" label="Loc">
          <MapSelect editMode="direct" value={external} />
        </FormItem>
      </Form>,
    );
    expect(
      disabledRender.container.querySelector(".mp-field-decorator--disabled"),
    ).not.toBeNull();
    disabledRender.unmount();

    const prettyRender = render(
      <MapSelect
        value={external}
        readPretty
        renderRead={({ text, coordinates }) => `Read:${text}@${coordinates?.join(",")}`}
      />,
    );
    expect(prettyRender.container.textContent).toBe("Read:Initial HQ@116.4,39.9");
    prettyRender.unmount();

    const emptyPrettyRender = render(
      <MapSelect value={null} readPretty emptyText="No location selected" />,
    );
    expect(emptyPrettyRender.container.textContent).toBe("No location selected");
    emptyPrettyRender.unmount();
  });

  test("fills missing adcode via adcodeResolver and updates interaction reactively on disabled/readOnly", async () => {
    const mock = createMockMapProvider({ vendor: "qqmap", nativeCrs: "bd09" });
    const adcodeResolver = createAdcodeResolver([
      {
        value: "110000",
        label: "北京市",
        children: [{ value: "110108", label: "海淀区" }],
      },
    ]);
    const onChange = vi.fn();
    const onInit = vi.fn();

    const { container, rerender, unmount } = render(
      <Map
        vendor="qqmap"
        apiKey="demo-qq-key"
        coordinateType="bd09"
        language="zh-CN"
        region="CN"
        adcodeResolver={adcodeResolver}
        provider={mock.provider}
        fields={["longitude", "latitude", "address", "adcode"]}
        fieldNames={{ longitude: "lng", latitude: "lat", address: "addr" }}
        value={{ lng: 116.307, lat: 39.984 }}
        onChange={onChange}
        onInit={onInit}
        geocoder={async () => ({
          province: "北京市",
          city: "北京市",
          address: "北京市海淀区北四环西路66号",
        })}
      />,
    );

    await waitFor(() => {
      expect(container.querySelector(".mp-map__poi-address")?.textContent).toContain(
        "北京市海淀区北四环西路66号",
      );
      expect(onInit).toHaveBeenCalledWith(
        expect.objectContaining({ lng: 116.307, lat: 39.984 }),
        expect.objectContaining({
          lng: 116.307,
          lat: 39.984,
          addr: "北京市海淀区北四环西路66号",
          adcode: "110108",
        }),
      );
    });
    expect(onChange).not.toHaveBeenCalled();
    expect(mock.getLastInteraction()?.dragEnable).toBe(true);

    rerender(
      <Map
        vendor="qqmap"
        apiKey="demo-qq-key"
        coordinateType="bd09"
        language="zh-CN"
        region="CN"
        disabled
        adcodeResolver={adcodeResolver}
        provider={mock.provider}
        fields={["longitude", "latitude", "address", "adcode"]}
        fieldNames={{ longitude: "lng", latitude: "lat", address: "addr" }}
        value={{ lng: 116.307, lat: 39.984 }}
        onChange={onChange}
        onInit={onInit}
        geocoder={async () => ({
          province: "北京市",
          city: "北京市",
          address: "北京市海淀区北四环西路66号",
        })}
      />,
    );
    expect(mock.getLastInteraction()?.dragEnable).toBe(false);
    expect(mock.getLastInteraction()?.zoomEnable).toBe(false);

    rerender(
      <Map
        vendor="qqmap"
        apiKey="demo-qq-key"
        coordinateType="bd09"
        language="zh-CN"
        region="CN"
        adcodeResolver={adcodeResolver}
        provider={mock.provider}
        fields={["longitude", "latitude", "address", "adcode"]}
        fieldNames={{ longitude: "lng", latitude: "lat", address: "addr" }}
        value={{ lng: 116.307, lat: 39.984 }}
        onChange={onChange}
        onInit={onInit}
        geocoder={async () => ({
          province: "北京市",
          city: "北京市",
          address: "北京市海淀区北四环西路66号",
        })}
      />,
    );
    expect(mock.getLastInteraction()?.dragEnable).toBe(true);

    await act(async () => {
      mock.emitMoveEnd(116.31, 39.98);
    });
    await waitFor(() => {
      expect(onChange).toHaveBeenCalledTimes(1);
      expect(onChange.mock.calls[0]?.[0]).toEqual(
        expect.objectContaining({
          lng: 116.31,
          lat: 39.98,
          addr: "北京市海淀区北四环西路66号",
          adcode: "110108",
        }),
      );
    });
    unmount();
  });

  test("handles lng,lat candidate confirm, immutable resolvePoiDetail, inline config stability, silent backfill vs onChange, Map.setPropsDefaults inheritance, and open()/close()", async () => {
    const resolvePoiDetail = vi.fn(async (poi: PoiItem) => ({
      ...poi,
      location: { lng: 151.2093, lat: -33.8688 },
      needsDetail: false,
    }));
    const mock = createMockMapProvider({
      search: async q => ({
        items: [
          {
            id: "sydney-1",
            name: `${q} Google Place`,
            address: `${q} Street`,
            needsDetail: true,
          },
        ],
      }),
      resolvePoiDetail,
    });
    const loadSpy = vi.spyOn(mock.provider, "load");
    const onMapChange = vi.fn();

    function MapHarness() {
      const [val, setVal] = useState<MapValue | null>(null);
      const [tick, setTick] = useState(0);
      return (
        <div>
          <button type="button" data-testid="rerender" onClick={() => setTick(t => t + 1)}>
            {tick}
          </button>
          <Map
            value={val}
            onChange={(next, raw) => {
              setVal(next);
              onMapChange(next, raw);
            }}
            provider={mock.provider}
            plugins={["AMap.Scale"]}
            loader={{ timeoutMs: 5000 }}
            searchDelay={0}
          />
          <output data-testid="coords">
            {val ? `${val.longitude},${val.latitude},${val.name ?? ""}` : "NONE"}
          </output>
        </div>
      );
    }

    const mapRender = render(<MapHarness />);
    await waitFor(() => {
      expect(loadSpy).toHaveBeenCalledTimes(1);
    });

    fireEvent.click(mapRender.getByTestId("rerender"));
    await waitFor(() => {
      expect(loadSpy).toHaveBeenCalledTimes(1);
      expect(mock.isDestroyed()).toBe(false);
    });

    const input = mapRender.container.querySelector("input")!;
    fireEvent.change(input, { target: { value: "116.397, 39.908" } });
    await waitFor(() => {
      expect(mapRender.container.querySelectorAll(".mp-map__search-item")).toHaveLength(1);
    });
    expect(mapRender.getByTestId("coords").textContent).toBe("NONE");

    fireEvent.keyDown(mapRender.container.querySelector(".mp-map__search")!, { key: "Escape" });
    expect(mapRender.container.querySelector(".mp-map__search-dropdown")).toBeNull();

    fireEvent.change(input, { target: { value: "120.15, 30.28" } });
    await waitFor(() => {
      expect(mapRender.container.querySelectorAll(".mp-map__search-item")).toHaveLength(1);
    });
    fireEvent.keyDown(mapRender.container.querySelector(".mp-map__search")!, { key: "Enter" });
    await waitFor(() => {
      expect(mapRender.getByTestId("coords").textContent).toContain("120.15,30.28");
    });
    expect(onMapChange).toHaveBeenCalledTimes(1);

    fireEvent.change(input, { target: { value: "Sydney" } });
    await waitFor(() => {
      expect(mapRender.container.querySelector(".mp-map__search-item")).not.toBeNull();
    });
    fireEvent.click(mapRender.container.querySelector(".mp-map__search-item")!);
    await waitFor(() => {
      expect(resolvePoiDetail).toHaveBeenCalledTimes(1);
      expect(mapRender.getByTestId("coords").textContent).toBe(
        "151.2093,-33.8688,Sydney Google Place",
      );
    });
    mapRender.unmount();

    const defaultGeocoder = vi.fn(async (lng: number, lat: number) => ({
      name: `POI ${lng},${lat}`,
      address: `Road ${lng},${lat}`,
    }));
    const onSelectChange = vi.fn();
    let pickerInst: MapSelectInstance | null = null;

    Map.setPropsDefaults({
      geocoder: defaultGeocoder,
      controls: { scale: true, fullscreen: true },
    });

    try {
      function SelectDefaultsHarness() {
        const [val, setVal] = useState<MapValue | null>({ longitude: 116.4, latitude: 39.9 });
        return (
          <div>
            <MapSelect
              ref={inst => {
                pickerInst = inst;
              }}
              value={val}
              onChange={scoped => {
                onSelectChange(scoped);
                setVal(scoped);
              }}
              provider={mock.provider}
              center={[121.4737, 31.2304]}
              popupContainer={false}
            />
            <output data-testid="raw-has-addr">{val?.address ? "YES" : "NO"}</output>
          </div>
        );
      }

      const selectRender = render(<SelectDefaultsHarness />);
      await waitFor(() => {
        expect(selectRender.container.querySelector(".mp-map-select__trigger")?.textContent).toBe(
          "Road 116.4,39.9",
        );
      });
      expect(defaultGeocoder).toHaveBeenCalledTimes(1);
      expect(selectRender.getByTestId("raw-has-addr").textContent).toBe("NO");
      expect(onSelectChange).not.toHaveBeenCalled();

      act(() => {
        pickerInst?.open();
      });
      await waitFor(() => {
        expect(selectRender.container.querySelector(".mp-map-select__sheet")).not.toBeNull();
        expect(selectRender.container.querySelector(".mp-map__poi-name")?.textContent).toBe(
          "POI 116.4,39.9",
        );
      });
      expect(defaultGeocoder).toHaveBeenCalledTimes(1);

      const confirmBtn = Array.from(selectRender.container.querySelectorAll("button")).find(b =>
        /确认|确定|Ok|Confirm/i.test(b.textContent || ""),
      ) as HTMLButtonElement;
      fireEvent.click(confirmBtn);
      await waitFor(() => {
        expect(selectRender.getByTestId("raw-has-addr").textContent).toBe("YES");
        expect(onSelectChange).toHaveBeenCalledTimes(1);
      });
      selectRender.unmount();
    } finally {
      Map.setPropsDefaults({
        geocoder: undefined,
        controls: undefined,
      });
    }
  });

  test("supports pluggable locator, converts WGS-84 to vendor CRS, and resolves direct lng,lat search via geocoder", async () => {
    const mock = createMockMapProvider();
    const customLocator: Locator = vi.fn(async () => ({
      lng: 116.397428,
      lat: 39.90923,
      coordinateType: "wgs84" as const,
    }));
    let mapInst: MapExpose | null = null;
    const onChange = vi.fn();
    const geocoder = vi.fn(async (lng: number, lat: number) => ({
      name: `GeoName ${lng.toFixed(2)},${lat.toFixed(2)}`,
      address: `GeoAddr ${lng.toFixed(2)},${lat.toFixed(2)}`,
    }));

    const { container, unmount } = render(
      <Map
        ref={inst => {
          mapInst = inst;
        }}
        vendor="amap"
        center={[116.4, 39.9]}
        provider={mock.provider}
        locator={customLocator}
        geocoder={geocoder}
        searchDelay={0}
        onChange={onChange}
      />,
    );

    await waitFor(() => {
      expect(mapInst?.getMap()).toBeTruthy();
    });

    const input = container.querySelector("input")!;
    fireEvent.change(input, { target: { value: "120.15, 30.28" } });
    await waitFor(() => {
      expect(container.querySelectorAll(".mp-map__search-item")).toHaveLength(1);
    });
    fireEvent.keyDown(container.querySelector(".mp-map__search")!, { key: "Enter" });
    await waitFor(() => {
      expect(onChange).toHaveBeenCalledWith(
        expect.objectContaining({
          longitude: 120.15,
          latitude: 30.28,
          name: "GeoName 120.15,30.28",
          address: "GeoAddr 120.15,30.28",
        }),
        expect.any(Object),
      );
    });

    await act(async () => {
      await mapInst?.locate();
    });
    expect(customLocator).toHaveBeenCalledTimes(1);
    const lastCall = onChange.mock.calls.at(-1)?.[0];
    expect(lastCall.longitude).not.toBeCloseTo(116.397428, 4);
    expect(Math.abs(lastCall.longitude - 116.4038)).toBeLessThan(0.01);

    unmount();
  });

  test("keeps search input interactive inside Form while qqmapgl initializes, replays typed query on ready, and emits search errors once", async () => {
    let resolveLoad!: () => void;
    const searchSpy = vi.fn(async (q: string) => {
      if (q === "fail") {
        throw new Error("WebServiceAPI denied");
      }
      return {
        items: [
          {
            id: `qq-${q}`,
            name: `QQGL:${q}`,
            address: `Addr:${q}`,
            location: { lng: 116.4, lat: 39.9 },
          },
        ],
      };
    });
    const mock = createMockMapProvider({
      vendor: "qqmapgl",
      onLoad: () =>
        new Promise<void>(resolve => {
          resolveLoad = resolve;
        }),
      search: searchSpy,
    });

    const onLoadError = vi.fn();
    const { container, unmount } = render(
      <Form>
        <FormItem field="loc" label="Location">
          <Map
            vendor="qqmapgl"
            provider={mock.provider}
            searchDelay={0}
            onLoadError={onLoadError}
          />
        </FormItem>
      </Form>,
    );

    const input = container.querySelector<HTMLInputElement>(".mp-map__search input")!;
    expect(input).toBeTruthy();
    expect(input.disabled).toBe(false);

    fireEvent.change(input, { target: { value: "故宫" } });
    await waitFor(() => {
      expect(typeof resolveLoad).toBe("function");
    });
    await act(async () => {
      resolveLoad();
    });

    await waitFor(() => {
      expect(searchSpy).toHaveBeenCalledWith(
        "故宫",
        expect.objectContaining({ signal: expect.any(AbortSignal) }),
      );
      expect(container.querySelectorAll(".mp-map__search-item")).toHaveLength(1);
    });

    fireEvent.change(input, { target: { value: "fail" } });
    await waitFor(() => {
      expect(onLoadError).toHaveBeenCalledTimes(1);
    });

    unmount();
  });

  test("reactively updates already-mounted Map instances when Map.setPropsDefaults is called at runtime", async () => {
    const mock = createMockMapProvider({ vendor: "qqmapgl" });
    const statuses: string[] = [];
    const { container, unmount } = render(
      <Map onStatusChange={s => statuses.push(s.phase)} />,
    );
    expect(container.querySelector(".mp-map--local")).not.toBeNull();

    try {
      act(() => {
        Map.setPropsDefaults({
          vendor: "qqmapgl",
          apiKey: "demo-live-key",
          provider: mock.provider,
        });
      });

      await waitFor(() => {
        expect(container.querySelector(".mp-map--local")).toBeNull();
        expect(statuses).toContain("ready");
      });
    } finally {
      act(() => {
        Map.setPropsDefaults({
          vendor: undefined,
          apiKey: undefined,
          provider: undefined,
        });
      });
      unmount();
    }
  });

  test("shows placeholder and disables confirm when no location is selected in Map and MapSelect", async () => {
    const mock = createMockMapProvider();
    const geocoder = vi.fn(async (lng: number, lat: number) => ({
      address: `Selected ${lng},${lat}`,
    }));

    function MapEmptyHarness() {
      const [val, setVal] = useState<MapValue | null>(null);
      return (
        <div>
          <Map
            value={val}
            onChange={setVal}
            provider={mock.provider}
            geocoder={geocoder}
            showEditButton
          />
          <button type="button" data-testid="reset-map" onClick={() => setVal(null)}>
            reset
          </button>
        </div>
      );
    }

    const mapRender = render(<MapEmptyHarness />);
    await waitFor(() => {
      expect(mapRender.container.querySelector(".mp-map__poi-address")?.textContent).toBe("请选择");
    });
    expect(geocoder).not.toHaveBeenCalled();
    expect(mapRender.container.querySelector(".mp-map__poi-edit-button")).toBeNull();

    await act(async () => {
      mock.emitMoveEnd(120.2, 30.3);
    });
    await waitFor(() => {
      expect(mapRender.container.querySelector(".mp-map__poi-address")?.textContent).toBe(
        "Selected 120.2,30.3",
      );
      expect(mapRender.container.querySelector(".mp-map__poi-edit-button")).not.toBeNull();
    });

    fireEvent.click(mapRender.getByTestId("reset-map"));
    await waitFor(() => {
      expect(mapRender.container.querySelector(".mp-map__poi-address")?.textContent).toBe("请选择");
      expect(mapRender.container.querySelector(".mp-map__poi-edit-button")).toBeNull();
    });
    mapRender.unmount();

    const selectGeocoder = vi.fn(async (lng: number, lat: number) => ({
      address: `Picked ${lng},${lat}`,
    }));
    const onSelectChange = vi.fn();

    function SelectEmptyHarness() {
      const [val, setVal] = useState<MapValue | null>(null);
      return (
        <div>
          <MapSelect
            editMode="direct"
            value={val}
            onChange={scoped => {
              onSelectChange(scoped);
              setVal(scoped);
            }}
            provider={mock.provider}
            geocoder={selectGeocoder}
            clearable
            emptyValue={null}
            popupContainer={false}
          />
          <output data-testid="picked">{val ? val.address : "EMPTY"}</output>
        </div>
      );
    }

    const selectRender = render(<SelectEmptyHarness />);
    fireEvent.click(selectRender.container.querySelector(".mp-map-select__trigger")!);
    await waitFor(() => {
      expect(selectRender.container.querySelector(".mp-map__poi-address")?.textContent).toBe(
        "请选择",
      );
    });
    expect(selectGeocoder).not.toHaveBeenCalled();

    const confirmBtn = Array.from(selectRender.container.querySelectorAll("button")).find(b =>
      /确认|确定|Ok|Confirm/i.test(b.textContent || ""),
    ) as HTMLButtonElement;
    expect(confirmBtn.disabled).toBe(true);
    fireEvent.click(confirmBtn);
    expect(onSelectChange).not.toHaveBeenCalled();
    expect(selectRender.getByTestId("picked").textContent).toBe("EMPTY");

    await act(async () => {
      mock.emitMoveEnd(120.2, 30.3);
    });
    await waitFor(() => {
      expect(selectRender.container.querySelector(".mp-map__poi-address")?.textContent).toBe(
        "Picked 120.2,30.3",
      );
      expect(confirmBtn.disabled).toBe(false);
    });

    fireEvent.click(confirmBtn);
    await waitFor(() => {
      expect(selectRender.getByTestId("picked").textContent).toBe("Picked 120.2,30.3");
      expect(onSelectChange).toHaveBeenCalledTimes(1);
    });

    fireEvent.click(selectRender.container.querySelector(".mp-field-decorator__clear-btn")!);
    await waitFor(() => {
      expect(selectRender.getByTestId("picked").textContent).toBe("EMPTY");
    });

    fireEvent.click(selectRender.container.querySelector(".mp-map-select__trigger")!);
    await waitFor(() => {
      expect(selectRender.container.querySelector(".mp-map__poi-address")?.textContent).toBe(
        "请选择",
      );
      const reopenedConfirmBtn = Array.from(selectRender.container.querySelectorAll("button")).find(
        b => /确认|确定|Ok|Confirm/i.test(b.textContent || ""),
      ) as HTMLButtonElement;
      expect(reopenedConfirmBtn.disabled).toBe(true);
    });
    selectRender.unmount();
  });

  test("defaults to popup FieldReference + standard EditorPanel sheet, supports footer clear & readOnly guard", async () => {
    const val = { longitude: 121.47, latitude: 31.23, address: "Shanghai Bund" };
    const onClear = vi.fn();

    function PopupHarness() {
      const [current, setCurrent] = useState<MapValue | null>(val);
      return (
        <div>
          <MapSelect
            value={current}
            onChange={setCurrent}
            onClear={onClear}
            clearable
            emptyValue={null}
            popupContainer={false}
          />
          <output data-testid="popup-val">{current ? current.address : "EMPTY"}</output>
        </div>
      );
    }

    const view = render(<PopupHarness />);
    expect(view.container.querySelector(".mp-field-decorator")).toBeNull();
    expect(view.container.querySelector(".mp-field-presentation__reference")?.textContent).toBe(
      "Shanghai Bund",
    );

    fireEvent.click(view.container.querySelector(".mp-field-presentation__reference")!);
    await waitFor(() => {
      expect(view.container.querySelector(".mp-field-presentation__panel")).not.toBeNull();
    });
    expect(view.container.querySelector(".mp-field-presentation__toolbar")).not.toBeNull();
    expect(view.container.querySelector(".mp-field-presentation__close")).not.toBeNull();
    expect(
      view.container.querySelector(".mp-field-presentation__footer .mp-field-presentation__clear"),
    ).not.toBeNull();

    fireEvent.click(view.container.querySelector(".mp-field-presentation__clear")!);
    await waitFor(() => {
      expect(view.getByTestId("popup-val").textContent).toBe("EMPTY");
      expect(view.container.querySelector(".mp-field-presentation__panel")).toBeNull();
    });
    expect(onClear).toHaveBeenCalledTimes(1);
    view.unmount();

    const roDirect = render(<MapSelect value={val} editMode="direct" readOnly />);
    fireEvent.focus(roDirect.container.querySelector(".mp-map-select__trigger")!);
    expect(roDirect.container.querySelector(".mp-field-decorator--readonly")).not.toBeNull();
    expect(roDirect.container.querySelector(".mp-field-decorator--focus")).toBeNull();
    roDirect.unmount();

    const roPopup = render(<MapSelect value={val} readOnly popupContainer={false} />);
    expect(
      roPopup.container.querySelector(".mp-field-presentation__reference")?.getAttribute("aria-disabled"),
    ).toBe("true");
    fireEvent.click(roPopup.container.querySelector(".mp-field-presentation__reference")!);
    expect(roPopup.container.querySelector(".mp-field-presentation__panel")).toBeNull();
    roPopup.unmount();

    const prettyView = render(<MapSelect value={val} readPretty size="lg" />);
    expect(prettyView.container.querySelector(".mp-field-presentation__read--size-lg")).not.toBeNull();
    prettyView.unmount();
  });

  test("renders empty POI class and clears unsaved draft in-place without closing or emitting clear", async () => {
    const mock = createMockMapProvider();
    const onClear = vi.fn();

    function DraftClearHarness() {
      const [current, setCurrent] = useState<MapValue | null>(null);
      return (
        <div>
          <MapSelect
            value={current}
            onChange={setCurrent}
            onClear={onClear}
            clearable
            emptyValue={null}
            provider={mock.provider}
            geocoder={async (lng, lat) => ({ address: `Draft ${lng},${lat}` })}
            popupContainer={false}
          />
          <output data-testid="sheet-val">{current ? current.address : "EMPTY"}</output>
        </div>
      );
    }

    const view = render(<DraftClearHarness />);
    fireEvent.click(view.container.querySelector(".mp-field-presentation__reference")!);
    await waitFor(() => {
      expect(view.container.querySelector(".mp-map__poi--empty")).not.toBeNull();
    });
    expect(view.container.querySelector(".mp-field-presentation__clear")).toBeNull();

    await act(async () => {
      mock.emitMoveEnd(120.2, 30.3);
    });
    await waitFor(() => {
      expect(view.container.querySelector(".mp-map__poi--empty")).toBeNull();
      expect(view.container.querySelector(".mp-field-presentation__clear")).not.toBeNull();
    });

    fireEvent.click(view.container.querySelector(".mp-field-presentation__clear")!);
    await waitFor(() => {
      expect(view.container.querySelector(".mp-field-presentation__panel")).not.toBeNull();
      expect(view.container.querySelector(".mp-map__poi--empty")).not.toBeNull();
      expect(view.container.querySelector(".mp-map__poi-address")?.textContent).toBe("请选择");
      const confirmBtn = Array.from(view.container.querySelectorAll("button")).find(b =>
        /确认|确定|Ok|Confirm/i.test(b.textContent || ""),
      ) as HTMLButtonElement;
      expect(confirmBtn.disabled).toBe(true);
    });
    expect(onClear).not.toHaveBeenCalled();
    expect(view.getByTestId("sheet-val").textContent).toBe("EMPTY");
    view.unmount();
  });

  test("coalesces rapid moveEnd bursts into a single trailing geocode request while emitting all onMoveEnd events", async () => {
    const mock = createMockMapProvider();
    const onMoveEnd = vi.fn();
    const onChange = vi.fn();
    const geocoder = vi.fn(async (lng: number, lat: number) => ({
      address: `Addr ${lng},${lat}`,
    }));

    const onInit = vi.fn();
    const { unmount } = render(
      <Map
        defaultValue={{ longitude: 116.4, latitude: 39.9, address: "Start" }}
        provider={mock.provider}
        geocoder={geocoder}
        onInit={onInit}
        onMoveEnd={onMoveEnd}
        onChange={onChange}
      />,
    );

    await waitFor(() => {
      expect(onInit).toHaveBeenCalled();
    });
    geocoder.mockClear();

    await act(async () => {
      mock.emitMoveEnd(120.1, 30.1);
      mock.emitMoveEnd(120.2, 30.2);
      mock.emitMoveEnd(120.3, 30.3);
      mock.emitMoveEnd(120.4, 30.4);
    });

    expect(onMoveEnd).toHaveBeenCalledTimes(4);
    expect(geocoder).not.toHaveBeenCalled();

    await waitFor(() => {
      expect(geocoder).toHaveBeenCalledTimes(1);
      expect(geocoder).toHaveBeenCalledWith(
        120.4,
        30.4,
        expect.objectContaining({ signal: expect.any(AbortSignal) }),
      );
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    unmount();
  });

  test("cancels pending moveEnd geocode when locate fires immediately after user moveEnd", async () => {
    const mock = createMockMapProvider();
    const geocoder = vi.fn(async (lng: number, lat: number) => ({
      address: `Locate ${lng},${lat}`,
    }));
    const locator: Locator = async () => ({ lng: 121.47, lat: 31.23, coordinateType: "gcj02" });
    let mapInst: MapExpose | null = null;

    const onInit = vi.fn();
    const { unmount } = render(
      <Map
        ref={inst => {
          mapInst = inst;
        }}
        defaultValue={{ longitude: 116.4, latitude: 39.9, address: "Start" }}
        provider={mock.provider}
        locator={locator}
        geocoder={geocoder}
        onInit={onInit}
      />,
    );

    await waitFor(() => {
      expect(onInit).toHaveBeenCalled();
    });
    geocoder.mockClear();

    await act(async () => {
      mock.emitMoveEnd(121.47, 31.23);
      await mapInst?.locate();
    });
    await new Promise(r => setTimeout(r, 160));

    expect(geocoder).toHaveBeenCalledTimes(1);
    expect(geocoder).toHaveBeenCalledWith(
      121.47,
      31.23,
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
    unmount();
  });

  test("keeps programmatic guard active after ResizeObserver autoResize so delayed moveEnd does not trigger geocode", async () => {
    const origRO = globalThis.ResizeObserver;
    let resizeCallback: ResizeObserverCallback | undefined;
    globalThis.ResizeObserver = class {
      constructor(cb: ResizeObserverCallback) {
        resizeCallback = cb;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver;

    try {
      const mock = createMockMapProvider();
      const geocoder = vi.fn(async (lng: number, lat: number) => ({
        address: `Resized ${lng},${lat}`,
      }));
      const onInit = vi.fn();

      const { unmount } = render(
        <Map
          defaultValue={{ longitude: 116.4, latitude: 39.9, address: "Start" }}
          provider={mock.provider}
          geocoder={geocoder}
          onInit={onInit}
        />,
      );

      await waitFor(() => {
        expect(onInit).toHaveBeenCalled();
      });
      geocoder.mockClear();

      await act(async () => {
        resizeCallback?.(
          [{ contentRect: { width: 640, height: 320 } } as ResizeObserverEntry],
          {} as ResizeObserver,
        );
      });
      await new Promise(r => setTimeout(r, 40));
      await act(async () => {
        mock.emitMoveEnd(116.42, 39.92);
      });
      await new Promise(r => setTimeout(r, 160));

      expect(mock.getResizeCount()).toBeGreaterThanOrEqual(1);
      expect(geocoder).not.toHaveBeenCalled();
      unmount();
    } finally {
      globalThis.ResizeObserver = origRO;
    }
  });

  test("treats value=undefined as uncontrolled, keeps value=null strictly controlled, clears defined->undefined, and warns on missing onChange", async () => {
    const mock = createMockMapProvider();
    const { container, unmount } = render(
      <MapSelect
        editMode="direct"
        value={undefined}
        provider={mock.provider}
        geocoder={async (lng, lat) => ({ address: `Free ${lng},${lat}` })}
        popupContainer={false}
      />,
    );
    fireEvent.click(container.querySelector(".mp-map-select__trigger")!);
    await waitFor(() => expect(document.querySelector(".mp-map")).not.toBeNull());
    await act(async () => {
      mock.emitMoveEnd(116.45, 39.92);
    });
    await new Promise(r => setTimeout(r, 150));
    await waitFor(() => {
      expect(document.querySelector(".mp-map__poi-address")?.textContent).toContain("Free 116.45,39.92");
    });
    const confirmBtn = Array.from(document.querySelectorAll("button")).find(b =>
      /确认|确定|Ok|Confirm/i.test(b.textContent ?? ""),
    );
    fireEvent.click(confirmBtn!);
    await waitFor(() => {
      expect(container.querySelector(".mp-map-select__value")?.textContent).toBe("Free 116.45,39.92");
    });
    unmount();

    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      const r2 = render(
        <MapSelect
          editMode="direct"
          value={{ longitude: 116.4, latitude: 39.9, address: "Pinned" }}
          clearable
          emptyValue={null}
        />,
      );
      expect(r2.container.querySelector(".mp-map-select__value")?.textContent).toBe("Pinned");
      expect(warnSpy).toHaveBeenCalledTimes(1);
      r2.rerender(<MapSelect editMode="direct" value={null} clearable emptyValue={null} />);
      expect(r2.container.querySelector(".mp-map-select__value")?.textContent).toBe("请选择");
      r2.rerender(<MapSelect editMode="direct" value={undefined} clearable emptyValue={null} />);
      expect(r2.container.querySelector(".mp-map-select__value")?.textContent).toBe("请选择");
      r2.unmount();

      warnSpy.mockClear();
      const r3 = render(<Map value={null} />);
      expect(warnSpy).toHaveBeenCalledTimes(1);
      r3.unmount();
    } finally {
      warnSpy.mockRestore();
    }
  });
});
