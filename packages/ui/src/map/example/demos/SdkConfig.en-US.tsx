import { useEffect, useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";
import Map, {
  type MapLoadErrorSource,
  type MapStatus,
  type MapValue,
  type MapProps,
} from "@maple-design/ui-react/map";

interface StoredMapDemoSdk {
  vendor?: NonNullable<MapProps["vendor"]>;
  keys?: Partial<Record<NonNullable<MapProps["vendor"]>, string>>;
  securityJsCode?: string;
}

const STORAGE_KEY = "sparknest:map-demo-sdk";
const metaEnv =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};

const LOCAL_ENV_KEYS: Record<NonNullable<MapProps["vendor"]>, string> = {
  amap: (metaEnv.VITE_MAP_AMAP_KEY ?? "").trim(),
  qqmap: (metaEnv.VITE_MAP_QQMAP_KEY ?? "").trim(),
  qqmapgl: (metaEnv.VITE_MAP_QQMAPGL_KEY ?? metaEnv.VITE_MAP_QQMAP_KEY ?? "").trim(),
  google: (metaEnv.VITE_MAP_GOOGLE_KEY ?? "").trim(),
  bmapgl: (metaEnv.VITE_MAP_BMAPGL_KEY ?? "").trim(),
};
const LOCAL_ENV_AMAP_SECURITY = (metaEnv.VITE_MAP_AMAP_SECURITY_JS_CODE ?? "").trim();

function readStorage(): StoredMapDemoSdk {
  if (typeof window === "undefined") {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredMapDemoSdk) : {};
  } catch {
    return {};
  }
}

function writeStorage(next: StoredMapDemoSdk) {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

function resolveVendorKey(targetVendor: NonNullable<MapProps["vendor"]>, stored: StoredMapDemoSdk): string {
  return (
    LOCAL_ENV_KEYS[targetVendor] ||
    (stored.keys?.[targetVendor] ?? "").trim() ||
    (targetVendor === "qqmapgl" ? (stored.keys?.qqmap ?? "").trim() : "")
  );
}

function syncPageSdkDefaults(nextVendor: NonNullable<MapProps["vendor"]>, nextKey: string, nextSecurity: string) {
  Map.setPropsDefaults({
    vendor: nextVendor,
    apiKey: nextKey || undefined,
    securityJsCode: nextVendor === "amap" ? nextSecurity || undefined : undefined,
  });
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("sparknest:map-demo-sdk-change", {
        detail: { vendor: nextVendor, hasKey: Boolean(nextKey) },
      }),
    );
  }
}

const initialStored = readStorage();
const initialVendor: NonNullable<MapProps["vendor"]> = initialStored.vendor ?? "amap";
const initialKey = resolveVendorKey(initialVendor, initialStored);
const initialSecurity =
  LOCAL_ENV_AMAP_SECURITY || (initialStored.securityJsCode ?? "").trim();

syncPageSdkDefaults(initialVendor, initialKey, initialSecurity);

export default function SdkConfigDemo() {
  const [vendor, setVendor] = useState<NonNullable<MapProps["vendor"]>>(initialVendor);
  const [inputKey, setInputKey] = useState(initialKey);
  const [appliedKey, setAppliedKey] = useState(initialKey);
  const [inputSecurity, setInputSecurity] = useState(initialSecurity);
  const [appliedSecurity, setAppliedSecurity] = useState(initialSecurity);
  const [statusText, setStatusText] = useState(initialKey ? "loading" : "idle");
  const [location, setLocation] = useState<MapValue | null>({
    longitude: 116.397428,
    latitude: 39.90923,
    name: "Tiananmen Square",
    address: "East Chang an Avenue, Dongcheng District, Beijing",
  });

  const hasLocalKey = Boolean(LOCAL_ENV_KEYS[vendor]);
  const hasLocalSecurity = Boolean(LOCAL_ENV_AMAP_SECURITY);

  useEffect(() => {
    syncPageSdkDefaults(vendor, appliedKey, appliedSecurity);
  }, [vendor, appliedKey, appliedSecurity]);

  const handleVendorChange = (next: string | number | boolean | null) => {
    if (!next) {
      return;
    }
    const nextVendor = next as NonNullable<MapProps["vendor"]>;
    const stored = readStorage();
    writeStorage({ ...stored, vendor: nextVendor });
    const resolvedKey = resolveVendorKey(nextVendor, stored);
    setVendor(nextVendor);
    setInputKey(resolvedKey);
    setAppliedKey(resolvedKey);
    setStatusText(resolvedKey ? "loading" : "idle");
    syncPageSdkDefaults(nextVendor, resolvedKey, appliedSecurity);
    if (nextVendor === "qqmapgl") {
      Message.info(
        'Switched to QQMap GL: built-in TMap.service requires enabling "WebServiceAPI (Domain Whitelist)" in Tencent LBS Console.',
      );
    }
  };

  const commitKey = (rawValue: string) => {
    if (hasLocalKey) {
      return;
    }
    const trimmed = rawValue.trim();
    setInputKey(trimmed);
    if (trimmed === appliedKey) {
      return;
    }
    const stored = readStorage();
    writeStorage({
      ...stored,
      vendor,
      keys: { ...(stored.keys ?? {}), [vendor]: trimmed },
    });
    setAppliedKey(trimmed);
    setStatusText(trimmed ? "loading" : "idle");
    syncPageSdkDefaults(vendor, trimmed, appliedSecurity);
    Message.info(
      trimmed
        ? `Saved ${vendor} key and synced to all demos on this page`
        : "Cleared key; demos reverted to local mode",
    );
  };

  const commitSecurity = (rawValue: string) => {
    if (hasLocalSecurity) {
      return;
    }
    const trimmed = rawValue.trim();
    setInputSecurity(trimmed);
    if (trimmed === appliedSecurity) {
      return;
    }
    const stored = readStorage();
    writeStorage({
      ...stored,
      vendor,
      securityJsCode: trimmed,
    });
    setAppliedSecurity(trimmed);
    syncPageSdkDefaults(vendor, appliedKey, trimmed);
    Message.info(trimmed ? "Updated AMap securityJsCode" : "Cleared AMap securityJsCode");
  };

  const handleLoadError = (err: unknown, source: MapLoadErrorSource) => {
    const detail = err instanceof Error ? err.message : String(err);
    if (vendor === "qqmapgl" && (source === "search" || source === "geocoder")) {
      Message.warning(
        'QQMap GL built-in service rejected: enable "WebServiceAPI (Domain Whitelist)" for this key in Tencent LBS Console, or pass custom search / geocoder functions.',
      );
      return;
    }
    Message.warning(`[${vendor} · ${source}] ${detail}`);
  };

  return (
    <MpSpace direction="column">
      <MpRadioGroup
        aria-label="Map vendor"
        value={vendor}
        onChange={handleVendorChange}
        options={[
          { label: "AMap", value: "amap" },
          { label: "QQMap (2D)", value: "qqmap" },
          { label: "QQMap GL", value: "qqmapgl" },
          { label: "Google Maps", value: "google" },
          { label: "Baidu MapGL", value: "bmapgl" },
        ]}
      />
      {vendor === "qqmapgl" ? (
        <p>
          Note: 2D <code>qqmap</code> supports built-in search and geocoding out of the box,
          whereas <code>qqmapgl</code>&apos;s built-in <code>TMap.service</code> requires enabling
          &quot;WebServiceAPI (Domain Whitelist)&quot; for the key in Tencent LBS Console or
          passing custom <code>search</code> / <code>geocoder</code> functions.
        </p>
      ) : null}
      <MpInput
        value={inputKey}
        disabled={hasLocalKey}
        clearable={!hasLocalKey}
        placeholder={
          hasLocalKey
            ? "Loaded from local gitignored .env.development.local"
            : "Enter vendor JSAPI key (auto-synced to all demos on this page via Map.setPropsDefaults)"
        }
        onChange={val => setInputKey(val ?? "")}
        onBlur={() => commitKey(inputKey)}
        onClear={() => commitKey("")}
      />
      {vendor === "amap" ? (
        <MpInput
          value={inputSecurity}
          disabled={hasLocalSecurity}
          clearable={!hasLocalSecurity}
          placeholder={
            hasLocalSecurity
              ? "Loaded securityJsCode from local .env.development.local"
              : "Optional: AMap securityJsCode (auto-saves to localStorage on blur)"
          }
          onChange={val => setInputSecurity(val ?? "")}
          onBlur={() => commitSecurity(inputSecurity)}
          onClear={() => commitSecurity("")}
        />
      ) : null}
      <MpMapSelect
        value={location}
        onChange={setLocation}
        vendor={vendor}
        apiKey={appliedKey || undefined}
        securityJsCode={vendor === "amap" ? appliedSecurity || undefined : undefined}
        showName
        clearable
        onStatusChange={(status: MapStatus) => setStatusText(status.phase)}
        onLoadError={handleLoadError}
      />
      <p>
        Active vendor: {vendor} · Key source:{" "}
        {hasLocalKey
          ? "local gitignored (.env.development.local)"
          : appliedKey
            ? "localStorage"
            : "none (local demo mode)"}{" "}
        · Engine phase: {statusText}
      </p>
    </MpSpace>
  );
}
