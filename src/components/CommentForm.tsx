"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { useComments } from "@/hooks/use-comments";
import { CreateCommentDto } from "@/api/types/api";
import {
  isValidEmail,
  isValidUrl,
  isEmptyOrWhitespace,
  sanitizeText
} from "@/lib/comment-utils";

interface CommentFormProps {
  articleId: string;
  onSuccess?: () => void;
}

interface FormData {
  content: string;
  author: string;
  email: string;
  website: string;
}

interface FormErrors {
  content?: string;
  author?: string;
  email?: string;
  website?: string;
  general?: string;
}

export function CommentForm({ articleId, onSuccess }: CommentFormProps) {
  const { createComment, isCreating, createError } = useComments(articleId);

  const [formData, setFormData] = useState<FormData>({
    content: "",
    author: "",
    email: "",
    website: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // 验证评论内容
    if (isEmptyOrWhitespace(formData.content)) {
      newErrors.content = "评论内容不能为空";
    } else if (formData.content.trim().length < 3) {
      newErrors.content = "评论内容至少需要3个字符";
    } else if (formData.content.trim().length > 1000) {
      newErrors.content = "评论内容不能超过1000个字符";
    }

    // 验证作者姓名
    if (isEmptyOrWhitespace(formData.author)) {
      newErrors.author = "请输入您的姓名";
    } else if (formData.author.trim().length < 2) {
      newErrors.author = "姓名至少需要2个字符";
    } else if (formData.author.trim().length > 50) {
      newErrors.author = "姓名不能超过50个字符";
    }

    // 验证邮箱
    if (isEmptyOrWhitespace(formData.email)) {
      newErrors.email = "请输入邮箱地址";
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = "请输入有效的邮箱地址";
    }

    // 验证网站（可选）
    if (formData.website.trim() && !isValidUrl(formData.website)) {
      newErrors.website = "请输入有效的网站地址（如：https://example.com）";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    field: keyof FormData
  ) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));

    // 清除该字段的错误信息
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      const createCommentDto: CreateCommentDto = {
        content: sanitizeText(formData.content),
        articleId: parseInt(articleId, 10),
        author: formData.author.trim(),
        email: formData.email.trim(),
        website: formData.website.trim() || undefined,
      };

      await createComment(createCommentDto);

      // 重置表单
      setFormData({
        content: "",
        author: "",
        email: "",
        website: "",
      });

      // 调用成功回调
      if (onSuccess) {
        onSuccess();
      }

    } catch (error) {
      console.error("创建评论失败:", error);
      setErrors({
        general: "提交评论失败，请稍后重试",
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>发表评论</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {errors.general && (
            <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-md">
              {errors.general}
            </div>
          )}

          <div>
            <label htmlFor="content" className="block text-sm font-medium mb-2">
              评论内容 *
            </label>
            <textarea
              id="content"
              value={formData.content}
              onChange={handleInputChange("content")}
              className={`w-full p-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary min-h-[100px] transition-colors ${
                errors.content ? "border-destructive" : "border-input"
              }`}
              placeholder="写下你的评论...支持换行"
              maxLength={1000}
              rows={4}
            />
            {errors.content && (
              <p className="text-destructive text-sm mt-1">{errors.content}</p>
            )}
            <div className="flex items-center justify-between mt-1">
              <p className="text-muted-foreground text-xs">
                {formData.content.trim().length}/1000 字符
              </p>
              {formData.content.trim().length > 800 && (
                <p className="text-amber-600 text-xs">
                  剩余 {1000 - formData.content.trim().length} 个字符
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="author" className="block text-sm font-medium mb-2">
                姓名 *
              </label>
              <Input
                id="author"
                type="text"
                value={formData.author}
                onChange={handleInputChange("author")}
                placeholder="您的姓名"
                className={errors.author ? "border-destructive" : ""}
                maxLength={50}
              />
              {errors.author && (
                <p className="text-destructive text-sm mt-1">{errors.author}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                邮箱 *
              </label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange("email")}
                placeholder="your@email.com"
                className={errors.email ? "border-destructive" : ""}
              />
              {errors.email && (
                <p className="text-destructive text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="website" className="block text-sm font-medium mb-2">
                网站
              </label>
              <Input
                id="website"
                type="url"
                value={formData.website}
                onChange={handleInputChange("website")}
                placeholder="https://example.com"
                className={errors.website ? "border-destructive" : ""}
              />
              {errors.website && (
                <p className="text-destructive text-sm mt-1">{errors.website}</p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <p className="text-xs text-muted-foreground">
              标记 * 的字段为必填项
            </p>
            <Button
              type="submit"
              disabled={isCreating}
              className="min-w-[100px]"
            >
              {isCreating ? "发布中..." : "发布评论"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}