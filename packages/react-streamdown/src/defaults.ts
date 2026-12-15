"use client";

import type { BundledTheme } from "streamdown";
import type { PluginConfig, ResolvedPluginConfig } from "./types";

/**
 * Default Shiki theme for code highlighting.
 * First value is light theme, second is dark theme.
 */
export const DEFAULT_SHIKI_THEME: [BundledTheme, BundledTheme] = [
  "github-light",
  "github-dark",
];

const PLUGIN_KEYS = ["code", "math", "cjk"] as const;

/**
 * Merges user plugin configuration with detected defaults.
 *
 * Rules:
 * - `false` = explicitly disable a plugin
 * - `undefined` = use default (auto-detect)
 * - plugin instance = use provided plugin
 * - mermaid requires explicit enabling (not auto-detected)
 */
export function mergePlugins(
  userPlugins: PluginConfig | undefined,
  defaultPlugins: ResolvedPluginConfig,
): ResolvedPluginConfig {
  const result: Record<string, unknown> = {};

  for (const key of PLUGIN_KEYS) {
    const userValue = userPlugins?.[key];
    if (userValue === false) continue;
    const value = userValue || defaultPlugins[key];
    if (value) result[key] = value;
  }

  // Mermaid requires explicit enabling (not auto-detected)
  const mermaid = userPlugins?.mermaid;
  if (mermaid && mermaid !== false) {
    result.mermaid = mermaid;
  }

  // [ai-reason vendored patch] streamdown 2.5 原生 plugins.renderers（自定义语言
  // 围栏渲染器，如 ```svg → SvgBlock）不在 PLUGIN_KEYS 中，上游 mergePlugins 会将其
  // 丢弃，导致经 StreamdownTextPrimitive 的对话面渲染器失效（表现为围栏仍显示源码）。
  // 此处透传 renderers；升级 vendored 源码时须保留本段。
  const renderers = userPlugins?.renderers;
  if (renderers) {
    result.renderers = renderers;
  }

  return result as ResolvedPluginConfig;
}
