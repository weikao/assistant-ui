/**
 * Enter 提交决策（纯逻辑，便于单测）。
 * 从 LexicalComposerInput.KeyboardPlugin 的 KEY_ENTER_COMMAND 处理中提取。
 */

export type EnterSubmitMode = "enter" | "ctrlEnter" | "none";

export type EnterKeyAction = "submit" | "newline";

export interface EnterKeyDecisionInput {
  submitMode: EnterSubmitMode;
  shiftKey: boolean;
  ctrlKey: boolean;
  metaKey: boolean;
  /** 线程是否正在运行。[PATCH] 不再影响决策：运行中提交由 runtime 排队闸门
   *（快照入队）接管，Enter 在此就地拦截会导致运行中 Enter 退化为换行、无法排队。 */
  isRunning?: boolean;
}

/** 判定 Enter 是提交还是换行（插件委托与 IME composing 已在调用方先行处理）。 */
export function enterKeyAction(input: EnterKeyDecisionInput): EnterKeyAction {
  const { submitMode, shiftKey, ctrlKey, metaKey } = input;
  if (shiftKey) return "newline";
  if (submitMode === "none") return "newline";
  if (submitMode === "ctrlEnter") {
    return ctrlKey || metaKey ? "submit" : "newline";
  }
  return !ctrlKey && !metaKey ? "submit" : "newline";
}
