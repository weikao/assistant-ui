import { describe, it, expect } from "vitest";
import { enterKeyAction } from "./enterKeyAction";

const base = {
  submitMode: "enter" as const,
  shiftKey: false,
  ctrlKey: false,
  metaKey: false,
};

describe("enterKeyAction", () => {
  it("enter 模式无修饰键 → 提交", () => {
    expect(enterKeyAction({ ...base })).toBe("submit");
  });

  it("运行中 Enter 仍提交（运行中提交由 runtime 排队闸门接管，不再就地拦截）", () => {
    expect(enterKeyAction({ ...base, isRunning: true })).toBe("submit");
  });

  it("运行中 ctrlEnter 模式 Ctrl+Enter 仍提交", () => {
    expect(
      enterKeyAction({
        ...base,
        submitMode: "ctrlEnter",
        ctrlKey: true,
        isRunning: true,
      }),
    ).toBe("submit");
  });

  it("Shift+Enter → 换行", () => {
    expect(enterKeyAction({ ...base, shiftKey: true })).toBe("newline");
  });

  it("enter 模式 Ctrl+Enter → 换行", () => {
    expect(enterKeyAction({ ...base, ctrlKey: true })).toBe("newline");
  });

  it("enter 模式 Meta+Enter → 换行", () => {
    expect(enterKeyAction({ ...base, metaKey: true })).toBe("newline");
  });

  it("ctrlEnter 模式 Ctrl → 提交", () => {
    expect(
      enterKeyAction({ ...base, submitMode: "ctrlEnter", ctrlKey: true }),
    ).toBe("submit");
  });

  it("ctrlEnter 模式 Meta → 提交", () => {
    expect(
      enterKeyAction({ ...base, submitMode: "ctrlEnter", metaKey: true }),
    ).toBe("submit");
  });

  it("ctrlEnter 模式无修饰键 → 换行", () => {
    expect(enterKeyAction({ ...base, submitMode: "ctrlEnter" })).toBe(
      "newline",
    );
  });

  it("none 模式 → 换行", () => {
    expect(enterKeyAction({ ...base, submitMode: "none" })).toBe("newline");
  });
});
