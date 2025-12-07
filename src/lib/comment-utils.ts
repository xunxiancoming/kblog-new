import { formatDistanceToNow, parseISO } from "date-fns";
import { zhCN } from "date-fns/locale";

/**
 * 格式化评论时间显示
 */
export function formatCommentTime(dateString: string): string {
  try {
    const date = parseISO(dateString);
    return formatDistanceToNow(date, {
      addSuffix: true,
      locale: zhCN,
    });
  } catch (error) {
    console.error("日期格式化错误:", error);
    return "时间未知";
  }
}

/**
 * 获取用户姓名的首字母
 */
export function getInitials(name: string): string {
  if (!name || typeof name !== "string") {
    return "?";
  }

  return name
    .trim()
    .split(/\s+/)
    .map((n) => n.charAt(0).toUpperCase())
    .join("")
    .slice(0, 2);
}

/**
 * 验证邮箱格式
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

/**
 * 验证URL格式
 */
export function isValidUrl(url: string): boolean {
  try {
    const urlObj = new URL(url.trim());
    return urlObj.protocol === "http:" || urlObj.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * 截断文本，限制长度
 */
export function truncateText(text: string, maxLength: number): string {
  if (!text || text.length <= maxLength) {
    return text || "";
  }
  return text.substring(0, maxLength).trim() + "...";
}

/**
 * 防止XSS攻击的文本清理
 */
export function sanitizeText(text: string): string {
  return text
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

/**
 * 检查内容是否为空或只有空白字符
 */
export function isEmptyOrWhitespace(text: string): boolean {
  return !text || text.trim().length === 0;
}