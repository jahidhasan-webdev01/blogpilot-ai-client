// src/lib/api/blogs.ts
import { auth } from "@/lib/firebase";

import { apiFetch } from "./client";
import { IBlogData } from "@/components/ui/BlogCard";

export interface FetchBlogsParams {
  search?: string;
  category?: string;
  sort?: "asc" | "desc" | string;
  page?: number;
  limit?: number;
}

export interface BlogsFetchResult {
  blogs: IBlogData[];
  total: number;
  page: number;
  totalPages: number;
}

export interface BlogsAPIResponse {
  success?: boolean;
  message?: string;
  data?: {
    blogs: IBlogData[];
    total: number;
    page: number;
    totalPages: number;
  };
}

export interface CategoriesResponse {
  success: boolean;
  message?: string;
  data: string[];
}

export interface SingleBlogAPIResponse {
  success?: boolean;
  message?: string;
  data?: IBlogData;
}

export interface ICreateBlogPayload {
  title: string;
  shortDescription: string;
  content: string;
  category: string;
  image: string;
  authorEmail: string;
}

export const createBlog = async (
  blogData: Omit<ICreateBlogPayload, "authorEmail">
): Promise<boolean> => {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.email) {
      console.error("No authenticated user found.");
      return false;
    }

    // Extract Firebase JWT Token for auth header
    const token = await currentUser.getIdToken();

    // Attach authorEmail from logged-in session
    const fullPayload: ICreateBlogPayload = {
      ...blogData,
      authorEmail: currentUser.email,
    };

    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

    const response = await fetch(`${baseUrl}/api/blogs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(fullPayload),
    });

    const result = await response.json();
    return response.ok && result.success;
  } catch (error) {
    console.error("Error creating blog:", error);
    return false;
  }
};

/**
 * Fetch blogs from backend with dynamic query filtering (search, category, sort, pagination)
 */
export async function fetchBlogs(params?: FetchBlogsParams): Promise<BlogsFetchResult> {
  try {
    const query = new URLSearchParams();

    if (params?.search) query.append("search", params.search);
    if (params?.category && params.category !== "All") query.append("category", params.category);
    if (params?.sort) query.append("sort", params.sort);
    if (params?.page) query.append("page", params.page.toString());
    if (params?.limit) query.append("limit", params.limit.toString());

    const queryString = query.toString();
    const endpoint = `/api/blogs${queryString ? `?${queryString}` : ""}`;

    const json = await apiFetch<BlogsAPIResponse>(endpoint);

    // Case 1: Standard nested response -> { success: true, data: { blogs: [...], total, page, totalPages } }
    if (json?.success && json.data) {
      return {
        blogs: json.data.blogs || [],
        total: json.data.total || 0,
        page: json.data.page || 1,
        totalPages: json.data.totalPages || 1,
      };
    }

    // Fallback empty result
    return { blogs: [], total: 0, page: 1, totalPages: 1 };
  } catch (error) {
    console.warn("API offline or error occurred. Returning fallback blogs:", error);

    // Development Fallback Data
    return {
      blogs: [
        {
          _id: "demo-1",
          title: "Agentic AI Workflows in Full-Stack Web Development",
          shortDescription:
            "Discover how autonomous agents handle end-to-end web workflows using MERN stack architectures.",
          category: "Technology",
          image:
            "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
          authorEmail: "admin@blogpilot.ai",
        },
      ],
      total: 1,
      page: 1,
      totalPages: 1,
    };
  }
}

/**
 * Fetch available blog categories from backend
 */
export async function fetchBlogCategories(): Promise<string[]> {
  try {
    const json = await apiFetch<CategoriesResponse>("/api/blogs/categories");
    if (json.success && Array.isArray(json.data)) {
      return json.data;
    }
    return ["Technology"];
  } catch (error) {
    console.warn("Could not fetch categories, falling back to default:", error);
    return ["Technology"];
  }
}

export async function fetchBlogById(id: string): Promise<IBlogData | null> {
  try {
    const json = await apiFetch<SingleBlogAPIResponse | IBlogData>(`/api/blogs/${id}`);

    // Matches your backend response: { success: true, data: { _id, title, ... } }
    if (json && "data" in json && json.data) {
      return json.data;
    }

    // Direct object response fallback { _id, title, ... }
    if (json && "_id" in json) {
      return json as unknown as IBlogData;
    }

    return null;
  } catch (error) {
    console.error(`Error fetching blog ${id}:`, error);
    return null;
  }
}

/**
 * Delete a blog post by ID
 */
export async function deleteBlog(id: string): Promise<boolean> {
  try {
    await apiFetch(`/api/blogs/${id}`, {
      method: "DELETE",
    });
    return true;
  } catch (error) {
    console.error("Failed to delete blog:", error);
    return false;
  }
}

export const getMyBlogs = async () => {
  try {
    const currentUser = auth.currentUser;
    if (!currentUser) return null;

    const token = await currentUser.getIdToken();
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

    const response = await fetch(`${baseUrl}/api/blogs/my-blogs`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();
    return result.success ? result.data : null;
  } catch (error) {
    console.error("Error fetching my blogs:", error);
    return null;
  }
};

// src/lib/api/blogs.ts (or your API utility file)

export interface AIGeneratePayload {
  topic: string;
  category: string;
  tone: string;
  length: string;
}

export const generateAIBlog = async (payload: AIGeneratePayload): Promise<string | null> => {
  try {
    // Retrieve token (adjust based on how your auth helper exposes the token)
    const token = await auth.currentUser?.getIdToken();

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/ai/generate-blog`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();
    if (response.ok && result.success) {
      return result.data; // Raw text response from Groq
    }
    return null;
  } catch (err) {
    console.error("Error generating blog with AI:", err);
    return null;
  }
};


// src/lib/api/blogs.ts

export interface ChatPayload {
  blog: string;
  message: string;
}

export const chatWithAI = async (payload: ChatPayload): Promise<string | null> => {
  try {
    const token = await auth.currentUser?.getIdToken();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/ai/chat`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      }
    );

    const result = await response.json();
    if (response.ok && result.success) {
      return result.data; // AI response string
    }
    return null;
  } catch (err) {
    console.error("Error chatting with AI:", err);
    return null;
  }
};